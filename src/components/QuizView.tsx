import { useState } from 'react';
import { ArrowRight, Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  JEWELRY_QUIZ_QUESTIONS,
  QUIZ_DISCOUNT_PERCENT,
  QUIZ_PASS_SCORE
} from '../data/quiz';
import { CouponRecord, PageView, UserAccount } from '../types';

interface QuizViewProps {
  activeUser: UserAccount | null;
  onRecordResult: (
    score: number,
    total: number
  ) => { passed: boolean; coupon?: CouponRecord; alreadyHasActive?: boolean };
  onNavigate: (page: PageView) => void;
}

export function QuizView({ activeUser, onRecordResult, onNavigate }: QuizViewProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    passed: boolean;
    coupon?: CouponRecord;
    alreadyHasActive?: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const total = JEWELRY_QUIZ_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === total;

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    const score = JEWELRY_QUIZ_QUESTIONS.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const outcome = onRecordResult(score, total);
    setResult({
      score,
      passed: outcome.passed,
      coupon: outcome.coupon,
      alreadyHasActive: outcome.alreadyHasActive
    });
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setCopied(false);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="quiz-page mx-auto max-w-[1040px] px-6 py-12 lg:py-16">
      <div className="quiz-intro border-b border-hairline pb-6">
        <p className="text-xs font-medium tracking-wide text-gold">
          Traditional Design Quiz · Reward: {QUIZ_DISCOUNT_PERCENT}% Off Coupon
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          South Indian Bridal Jewelry Quiz
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-muted">
          Answer {QUIZ_PASS_SCORE} of {total} questions correctly to earn a
          single-use {QUIZ_DISCOUNT_PERCENT}% discount coupon saved automatically
          under your account dashboard.
        </p>
      </div>

      {/* Submission Result Panel */}
      {submitted && result && (
        <div
          className={`mt-8 border p-6 sm:p-8 ${
            result.passed
              ? 'border-gold bg-linen'
              : 'border-maroon/35 bg-maroon/5'
          }`}
        >
          <p className="text-xs font-medium tracking-wide text-stone-muted">
            Quiz Result ·{' '}
            <span className="font-mono tabular-nums">
              {result.score} / {total}
            </span>{' '}
            Correct
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal">
            {result.passed
              ? 'Congratulations — you passed the heritage quiz'
              : `You scored ${result.score} out of ${total} — review below and try again`}
          </h2>

          {result.passed && activeUser && result.coupon && (
            <div className="mt-6 border border-hairline bg-ivory p-5">
              <p className="text-xs text-stone-muted">
                {result.alreadyHasActive
                  ? 'Your account already holds an active reward coupon:'
                  : 'Saved to your account dashboard for checkout:'}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-2xl font-medium tracking-wider text-maroon">
                    {result.coupon.code}
                  </p>
                  <p className="mt-1 text-xs text-stone-muted">
                    {result.coupon.discountPercent}% off one order · Valid until{' '}
                    {new Date(result.coupon.expiresAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopyCode(result.coupon!.code)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 border border-hairline bg-ivory px-4 text-xs font-medium text-charcoal hover:border-charcoal"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Code
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 bg-maroon px-5 text-xs font-medium text-ivory hover:bg-maroon-dark"
                  >
                    View on Dashboard
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {result.passed && !activeUser && (
            <div className="mt-6 border border-hairline bg-ivory p-5">
              <p className="text-sm text-charcoal">
                Sign in or create an account now so we can save your{' '}
                {QUIZ_DISCOUNT_PERCENT}% coupon directly to your User Dashboard.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 bg-maroon px-5 text-xs font-medium text-ivory hover:bg-maroon-dark"
              >
                Sign In to Claim Coupon
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-10 cursor-pointer items-center gap-2 border border-charcoal/25 px-4 text-xs font-medium text-charcoal hover:border-charcoal"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Retake Quiz
            </button>
            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="cursor-pointer border-b border-charcoal/40 pb-0.5 text-xs font-medium text-charcoal hover:border-maroon hover:text-maroon"
            >
              Browse Bridal Collection
            </button>
          </div>
        </div>
      )}

      {/* Progress Line */}
      {!submitted && (
        <div className="quiz-progress mt-6 flex items-center justify-between text-xs text-stone-muted">
          <span className="tabular-nums">
            {answeredCount} of {total} answered
          </span>
          <span>
            {activeUser
              ? `Signed in as ${activeUser.fullName}`
              : 'Tip: Sign in on Dashboard to save your earned coupon'}
          </span>
          <div className="quiz-progress-track" aria-hidden="true"><span style={{ width: `${answeredCount / total * 100}%` }}/></div>
        </div>
      )}

      {/* Questions */}
      <ol className="quiz-questions mt-8 space-y-8">
        {JEWELRY_QUIZ_QUESTIONS.map((q, qIdx) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.correctIndex;
          return (
            <li key={q.id} className="quiz-question border-b border-hairline pb-8 last:border-b-0">
              <p className="text-xs font-medium text-gold tabular-nums">
                Question {qIdx + 1} of {total}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-charcoal">
                {q.question}
              </h2>

              <div className="mt-4 space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const chosen = selected === optIdx;
                  const rightOption = optIdx === q.correctIndex;
                  let styleClasses =
                    'border-hairline bg-ivory text-charcoal hover:border-charcoal/60';
                  if (submitted) {
                    if (rightOption) {
                      styleClasses = 'border-gold bg-linen text-charcoal font-medium';
                    } else if (chosen && !rightOption) {
                      styleClasses = 'border-maroon/50 bg-maroon/5 text-maroon';
                    } else {
                      styleClasses = 'border-hairline bg-ivory text-stone-muted opacity-75';
                    }
                  } else if (chosen) {
                    styleClasses = 'border-maroon bg-maroon/5 text-maroon font-medium';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      aria-pressed={chosen}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-4 border px-4 py-3.5 text-left text-sm transition-colors disabled:cursor-default ${styleClasses}`}
                    >
                      <span className="quiz-option-mark" aria-hidden="true"/><span className="quiz-option-text">{opt}</span>
                      {submitted && rightOption && (
                        <Check className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      )}
                      {submitted && chosen && !rightOption && (
                        <X className="h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 bg-linen px-4 py-3 text-xs leading-relaxed text-espresso">
                  <p className="font-semibold text-charcoal">
                    {isCorrect ? 'Correct.' : 'Good to know.'} {q.explanation}
                  </p>
                  <p className="mt-1 text-stone-muted">{q.heritageNote}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {!submitted && (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-stone-muted">
            Pass threshold: {QUIZ_PASS_SCORE}/{total} ({Math.round((QUIZ_PASS_SCORE / total) * 100)}%)
          </p>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="inline-flex h-11 cursor-pointer items-center gap-2 bg-maroon px-8 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-45"
          >
            Submit Quiz
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
