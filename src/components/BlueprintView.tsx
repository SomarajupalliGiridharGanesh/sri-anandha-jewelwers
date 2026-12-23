import { useState, useEffect } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  DYNAMODB_TABLES,
  FLASK_APP_SNIPPET,
  IAM_POLICY_JSON,
  QA_CHECKLIST_ITEMS,
  SECURITY_GROUP_RULES,
  SETUP_TABLES_SNIPPET
} from '../data/blueprint';

type BlueprintTab = 'architecture' | 'dynamodb' | 'security' | 'code' | 'testing';

const QA_STORAGE_KEY = 'sri_anandha_qa_checks_v1';

export function BlueprintView() {
  const [tab, setTab] = useState<BlueprintTab>('architecture');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem(QA_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Ignore storage error
    }
  }, [checked]);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const completedCount = QA_CHECKLIST_ITEMS.filter((item) => checked[item.id]).length;

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-medium tracking-wide text-gold">
          AWS Reference Implementation · ap-south-1 (Mumbai)
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          Cloud Architecture & Flask Blueprint
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-muted">
          Complete deployment blueprint for hosting Sri Anandha Jewelers on Amazon
          EC2 with Flask, Gunicorn, boto3, an IAM Instance Profile role, and six
          Amazon DynamoDB tables.
        </p>
      </div>

      {/* Tabs */}
      <div
        className="mt-8 flex flex-wrap gap-1 bg-linen p-1"
        role="tablist"
        aria-label="Blueprint sections"
      >
        {(
          [
            { id: 'architecture', label: 'Architecture & Flow' },
            { id: 'dynamodb', label: 'DynamoDB Schema' },
            { id: 'security', label: 'IAM & Security Groups' },
            { id: 'code', label: 'Flask + boto3 Code' },
            { id: 'testing', label: `QA Checklist (${completedCount}/${QA_CHECKLIST_ITEMS.length})` }
          ] as { id: BlueprintTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`cursor-pointer px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              tab === item.id
                ? 'bg-ivory text-maroon shadow-sm'
                : 'text-stone-muted hover:text-charcoal'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Architecture Diagram & Request Flow */}
      {tab === 'architecture' && (
        <div className="mt-8 space-y-10">
          <div className="overflow-x-auto border border-hairline bg-linen p-6 sm:p-8">
            <svg
              viewBox="0 0 980 230"
              className="mx-auto w-full min-w-[740px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="AWS architecture diagram connecting Customer Browser, Security Group, EC2 Flask app, IAM Role, and Amazon DynamoDB"
            >
              {/* Node 1: Customer */}
              <rect x="16" y="64" width="150" height="96" fill="#faf8f4" stroke="#dfd8cb" strokeWidth="1.5" />
              <text x="91" y="102" textAnchor="middle" fill="#6b1d2a" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">CUSTOMER</text>
              <text x="91" y="122" textAnchor="middle" fill="#1c1917" fontSize="13" fontWeight="600" fontFamily="Cormorant Garamond, serif">Web Browser</text>
              <text x="91" y="142" textAnchor="middle" fill="#625b54" fontSize="10" fontFamily="IBM Plex Mono, monospace">HTTPS :443</text>

              {/* Arrow 1 -> 2 */}
              <line x1="166" y1="112" x2="218" y2="112" stroke="#8c6a22" strokeWidth="1.5" />
              <polygon points="218,107 228,112 218,117" fill="#8c6a22" />

              {/* Node 2: Security Group */}
              <rect x="228" y="44" width="160" height="136" fill="#faf8f4" stroke="#8c6a22" strokeWidth="1.25" strokeDasharray="4 3" />
              <text x="308" y="80" textAnchor="middle" fill="#8c6a22" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">EC2 FIREWALL</text>
              <text x="308" y="102" textAnchor="middle" fill="#1c1917" fontSize="13" fontWeight="600" fontFamily="Cormorant Garamond, serif">Security Group</text>
              <text x="308" y="126" textAnchor="middle" fill="#625b54" fontSize="10" fontFamily="IBM Plex Mono, monospace">80 / 443: 0.0.0.0/0</text>
              <text x="308" y="144" textAnchor="middle" fill="#625b54" fontSize="10" fontFamily="IBM Plex Mono, monospace">22: ADMIN_IP/32</text>
              <text x="308" y="162" textAnchor="middle" fill="#6b1d2a" fontSize="10" fontFamily="IBM Plex Mono, monospace">5000: Localhost</text>

              {/* Arrow 2 -> 3 */}
              <line x1="388" y1="112" x2="438" y2="112" stroke="#8c6a22" strokeWidth="1.5" />
              <polygon points="438,107 448,112 438,117" fill="#8c6a22" />

              {/* Node 3: Amazon EC2 */}
              <rect x="448" y="44" width="190" height="136" fill="#1c1917" />
              <text x="543" y="80" textAnchor="middle" fill="#b69142" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">AMAZON EC2</text>
              <text x="543" y="102" textAnchor="middle" fill="#faf8f4" fontSize="14" fontWeight="600" fontFamily="Cormorant Garamond, serif">Nginx + Gunicorn</text>
              <text x="543" y="124" textAnchor="middle" fill="#faf8f4" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Flask Web App + boto3</text>
              <text x="543" y="148" textAnchor="middle" fill="#dfd8cb" fontSize="10" fontFamily="IBM Plex Mono, monospace">Routes: /login /wishlist</text>
              <text x="543" y="164" textAnchor="middle" fill="#dfd8cb" fontSize="10" fontFamily="IBM Plex Mono, monospace">/cart /quiz /checkout</text>

              {/* IAM Role Badge Below EC2 */}
              <line x1="543" y1="180" x2="543" y2="196" stroke="#8c6a22" strokeWidth="1.25" />
              <text x="543" y="212" textAnchor="middle" fill="#6b1d2a" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                IAM Instance Profile (No Hardcoded AWS Keys)
              </text>

              {/* Arrow 3 -> 4 */}
              <line x1="638" y1="112" x2="700" y2="112" stroke="#8c6a22" strokeWidth="1.5" />
              <polygon points="700,107 710,112 700,117" fill="#8c6a22" />
              <text x="670" y="102" textAnchor="middle" fill="#625b54" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">STS + TLS</text>

              {/* Node 4: Amazon DynamoDB */}
              <rect x="710" y="28" width="250" height="168" fill="#faf8f4" stroke="#6b1d2a" strokeWidth="1.5" />
              <text x="835" y="58" textAnchor="middle" fill="#6b1d2a" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">AMAZON DYNAMODB</text>
              <text x="835" y="78" textAnchor="middle" fill="#1c1917" fontSize="13" fontWeight="600" fontFamily="Cormorant Garamond, serif">NoSQL Managed Tables</text>
              <text x="734" y="106" fill="#292524" fontSize="11" fontFamily="IBM Plex Mono, monospace">· saj_users</text>
              <text x="854" y="106" fill="#292524" fontSize="11" fontFamily="IBM Plex Mono, monospace">· saj_jewelry</text>
              <text x="734" y="130" fill="#292524" fontSize="11" fontFamily="IBM Plex Mono, monospace">· saj_wishlist</text>
              <text x="854" y="130" fill="#292524" fontSize="11" fontFamily="IBM Plex Mono, monospace">· saj_cart</text>
              <text x="734" y="154" fill="#6b1d2a" fontSize="11" fontFamily="IBM Plex Mono, monospace">· saj_coupons</text>
              <text x="854" y="154" fill="#292524" fontSize="11" fontFamily="IBM Plex Mono, monospace">· saj_orders</text>
              <text x="835" y="180" textAnchor="middle" fill="#625b54" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">On-Demand Billing (Scale-to-Zero)</text>
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-charcoal">
                01. Request Lifecycle: Quiz to Checkout Discount
              </h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-espresso">
                <li>
                  <strong className="text-charcoal">Authentication:</strong> Flask checks the signed session cookie populated after verifying the salted password hash in <code className="font-mono text-xs">saj_users</code>.
                </li>
                <li>
                  <strong className="text-charcoal">Wishlist & Bag:</strong> POST routes execute <code className="font-mono text-xs">put_item</code> and <code className="font-mono text-xs">delete_item</code> scoped strictly to the session <code className="font-mono text-xs">user_id</code> partition key.
                </li>
                <li>
                  <strong className="text-charcoal">Coupon Issuance:</strong> Scoring 4/5 or higher generates a unique <code className="font-mono text-xs">ANANDHA10-XXXX</code> item inside <code className="font-mono text-xs">saj_coupons</code> with <code className="font-mono text-xs">used: false</code>.
                </li>
                <li>
                  <strong className="text-charcoal">Atomic Checkout Redemption:</strong> <code className="font-mono text-xs">update_item</code> applies a <code className="font-mono text-xs">ConditionExpression</code> ensuring <code className="font-mono text-xs">used = false</code> before deducting 10% and writing the order receipt to <code className="font-mono text-xs">saj_orders</code>.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-charcoal">
                02. Cloud Cost & Reliability Choices
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-espresso">
                <li>
                  <strong className="text-charcoal">DynamoDB On-Demand:</strong> <code className="font-mono text-xs">PAY_PER_REQUEST</code> avoids idle provisioned-capacity bills for boutique bridal traffic spikes.
                </li>
                <li>
                  <strong className="text-charcoal">Single Region Proximity:</strong> Hosting both EC2 and DynamoDB in <code className="font-mono text-xs">ap-south-1</code> (Mumbai) keeps latency low for South Indian shoppers and eliminates cross-region transfer charges.
                </li>
                <li>
                  <strong className="text-charcoal">Gateway VPC Endpoint:</strong> Routes DynamoDB traffic privately over AWS’s backbone network at zero extra hourly endpoint fee.
                </li>
                <li>
                  <strong className="text-charcoal">CloudWatch Logs:</strong> Application error logs and coupon-redemption events stream under least-privilege log permissions for post-deployment testing.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: DynamoDB Tables */}
      {tab === 'dynamodb' && (
        <div className="mt-8 overflow-x-auto border-y border-hairline">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-xs text-stone-muted">
                <th className="py-3 pr-4 font-medium">Table Name</th>
                <th className="py-3 px-4 font-medium">Partition Key</th>
                <th className="py-3 px-4 font-medium">Sort Key</th>
                <th className="py-3 px-4 font-medium">Attributes</th>
                <th className="py-3 px-4 font-medium">Billing</th>
                <th className="py-3 pl-4 font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {DYNAMODB_TABLES.map((tbl) => (
                <tr key={tbl.name} className="align-top">
                  <td className="py-4 pr-4 font-mono text-xs font-medium text-maroon">
                    {tbl.name}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-charcoal">
                    {tbl.partitionKey}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-stone-muted">
                    {tbl.sortKey}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-stone-muted">
                    {tbl.attributes}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-charcoal">
                    {tbl.billing}
                  </td>
                  <td className="py-4 pl-4 text-xs leading-relaxed text-espresso">
                    {tbl.purpose}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: IAM Policy & Security Group */}
      {tab === 'security' && (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-charcoal">
                Least-Privilege EC2 IAM Role Policy
              </h2>
              <button
                type="button"
                onClick={() => copyText('iam', IAM_POLICY_JSON)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-hairline bg-ivory px-3 text-xs font-medium text-charcoal hover:border-charcoal"
              >
                {copiedId === 'iam' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy JSON
                  </>
                )}
              </button>
            </div>
            <pre className="mt-4 overflow-x-auto bg-charcoal p-5 font-mono text-xs leading-relaxed text-ivory/90">
              <code>{IAM_POLICY_JSON}</code>
            </pre>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              EC2 Security Group Rules
            </h2>
            <p className="mt-1 text-xs text-stone-muted">
              Gunicorn runs bound to localhost:5000 behind Nginx TLS termination.
            </p>
            <div className="mt-4 overflow-x-auto border-y border-hairline">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline text-stone-muted">
                    <th className="py-2.5 pr-3 font-medium">Rule</th>
                    <th className="py-2.5 px-3 font-medium">Port</th>
                    <th className="py-2.5 px-3 font-medium">Source</th>
                    <th className="py-2.5 pl-3 font-medium">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {SECURITY_GROUP_RULES.map((rule) => (
                    <tr key={`${rule.direction}-${rule.port}`} className="align-top">
                      <td className="py-3 pr-3 font-medium text-charcoal">
                        {rule.direction}
                      </td>
                      <td className="py-3 px-3 font-mono text-maroon">
                        {rule.port}
                      </td>
                      <td className="py-3 px-3 font-mono text-stone-muted">
                        {rule.source}
                      </td>
                      <td className="py-3 pl-3 leading-relaxed text-espresso">
                        {rule.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Flask + boto3 Reference Code */}
      {tab === 'code' && (
        <div className="mt-8 space-y-10">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-charcoal">
                  app.py — Flask Routes with DynamoDB & Atomic Coupon Check
                </h2>
                <p className="mt-0.5 text-xs text-stone-muted">
                  Uses the attached IAM Instance Profile via boto3 without embedding static credentials.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText('flask', FLASK_APP_SNIPPET)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-hairline bg-ivory px-3 text-xs font-medium text-charcoal hover:border-charcoal whitespace-nowrap shrink-0"
              >
                {copiedId === 'flask' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Python
                  </>
                )}
              </button>
            </div>
            <pre className="mt-4 overflow-x-auto bg-charcoal p-5 font-mono text-xs leading-relaxed text-ivory/90">
              <code>{FLASK_APP_SNIPPET}</code>
            </pre>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-charcoal">
                setup_tables.py — Provision Six On-Demand DynamoDB Tables
              </h2>
              <button
                type="button"
                onClick={() => copyText('tables', SETUP_TABLES_SNIPPET)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-hairline bg-ivory px-3 text-xs font-medium text-charcoal hover:border-charcoal whitespace-nowrap shrink-0"
              >
                {copiedId === 'tables' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Python
                  </>
                )}
              </button>
            </div>
            <pre className="mt-4 overflow-x-auto bg-charcoal p-5 font-mono text-xs leading-relaxed text-ivory/90">
              <code>{SETUP_TABLES_SNIPPET}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Tab 5: Interactive QA Verification Checklist */}
      {tab === 'testing' && (
        <div className="mt-8">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-charcoal">
                Live Verification & Access Control Checklist
              </h2>
              <p className="mt-0.5 text-xs text-stone-muted">
                Test each feature directly inside this storefront and mark checks complete as you verify.
              </p>
            </div>
            <p className="font-mono text-sm font-medium text-maroon tabular-nums">
              {completedCount} / {QA_CHECKLIST_ITEMS.length} verified
            </p>
          </div>

          <ul className="divide-y divide-hairline border-b border-hairline">
            {QA_CHECKLIST_ITEMS.map((item) => {
              const isDone = Boolean(checked[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="flex w-full cursor-pointer items-start gap-4 py-5 text-left transition-colors hover:bg-linen/60"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                        isDone
                          ? 'border-maroon bg-maroon text-ivory'
                          : 'border-hairline bg-ivory'
                      }`}
                    >
                      {isDone && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          isDone ? 'text-stone-muted line-through' : 'text-charcoal'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-stone-muted">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
