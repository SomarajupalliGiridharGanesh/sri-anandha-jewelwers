import { useState, FormEvent } from 'react';
import { Lock } from 'lucide-react';
import { LotusSeal } from './EditorialArt';

interface AuthPanelProps {
  reason?: string;
  onRegister: (
    fullName: string,
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onLogin: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onSuccess?: () => void;
}

export function AuthPanel({ reason, onRegister, onLogin, onSuccess }: AuthPanelProps) {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result =
        mode === 'register'
          ? await onRegister(fullName, email, password)
          : await onLogin(email, password);
      if (!result.ok) {
        setError(result.error ?? 'Authentication failed. Please try again.');
      } else {
        onSuccess?.();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[960px] px-6 py-12 lg:py-16">
      <div className="grid grid-cols-1 overflow-hidden border border-hairline bg-ivory md:grid-cols-12">
        <div className="auth-aside flex flex-col justify-between bg-charcoal p-8 text-ivory md:col-span-5 md:p-10">
          <LotusSeal className="auth-seal"/>
          <div>
            <Lock className="h-5 w-5 text-gold-bright" aria-hidden="true" />
            <h1 className="mt-5 font-display text-3xl font-semibold leading-tight text-ivory">
              Customer Account
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ivory/80">
              {reason ??
                'Sign in or register to save heirloom favorites to your Wishlist, claim your 10% Heritage Quiz coupon, and track orders on your Dashboard.'}
            </p>
          </div>
          <p className="mt-10 text-xs leading-relaxed text-ivory/65">
            This is a browser-local demonstration account. Use a test password
            and sample details. Accounts and orders are saved on this device.
          </p>
        </div>

        <div className="p-8 md:col-span-7 md:p-10">
          <div className="flex gap-1 bg-linen p-1" role="tablist" aria-label="Account mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 cursor-pointer py-2 text-xs font-medium transition-colors ${
                mode === 'login'
                  ? 'bg-ivory text-maroon shadow-sm'
                  : 'text-stone-muted hover:text-charcoal'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`flex-1 cursor-pointer py-2 text-xs font-medium transition-colors ${
                mode === 'register'
                  ? 'bg-ivory text-maroon shadow-sm'
                  : 'text-stone-muted hover:text-charcoal'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-medium text-charcoal"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ananya Krishnan"
                  className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium text-charcoal"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium text-charcoal"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="border border-maroon/30 bg-maroon/5 px-3.5 py-2.5 text-xs font-medium text-maroon"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 h-11 w-full cursor-pointer bg-maroon text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? 'Please wait...'
                : mode === 'register'
                  ? 'Create Account'
                  : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
