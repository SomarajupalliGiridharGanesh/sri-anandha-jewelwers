import { Fragment, useState } from 'react';
import { ArrowRight, Check, Copy, LogOut } from 'lucide-react';
import { formatInr, JEWELRY_CATALOG } from '../data/catalog';
import { PageView, UserAccount } from '../types';
import { AuthPanel } from './AuthPanel';

interface DashboardViewProps {
  activeUser: UserAccount | null;
  onRegister: (
    fullName: string,
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onLogin: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onLogout: () => void;
  onNavigate: (page: PageView) => void;
}

export function DashboardView({
  activeUser,
  onRegister,
  onLogin,
  onLogout,
  onNavigate
}: DashboardViewProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  if (!activeUser) {
    return (
      <AuthPanel
        reason="Sign in or register to view your saved coupons, wishlist pieces, heritage quiz score, and bridal order history."
        onRegister={onRegister}
        onLogin={onLogin}
      />
    );
  }

  const activeCouponsCount = activeUser.coupons.filter(
    (c) => !c.used && new Date(c.expiresAt).getTime() > Date.now()
  ).length;

  const savedWishlistItems = JEWELRY_CATALOG.filter((item) =>
    activeUser.wishlist.includes(item.id)
  );

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 1600);
    } catch {
      setCopiedCode(null);
    }
  };

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wide text-gold">
            Customer Dashboard · Member since{' '}
            {new Date(activeUser.createdAt).toLocaleDateString('en-IN', {
              month: 'short',
              year: 'numeric'
            })}
          </p>
          <h1 className="mt-1.5 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
            {activeUser.fullName}
          </h1>
          <p className="mt-1 text-sm text-stone-muted">{activeUser.email}</p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex h-10 cursor-pointer items-center gap-2 border border-hairline px-4 text-xs font-medium text-charcoal transition-colors hover:border-maroon hover:text-maroon whitespace-nowrap shrink-0"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </button>
      </div>

      {/* 3-Column Summary Row */}
      <div className="grid grid-cols-1 divide-y divide-hairline border-b border-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="py-6 sm:pr-6">
          <p className="text-xs text-stone-muted">Saved Wishlist Items</p>
          <p className="mt-1 font-mono text-3xl font-medium text-charcoal tabular-nums">
            {activeUser.wishlist.length}
          </p>
        </div>
        <div className="py-6 sm:px-6">
          <p className="text-xs text-stone-muted">Active Discount Coupons</p>
          <p className="mt-1 font-mono text-3xl font-medium text-maroon tabular-nums">
            {activeCouponsCount}
          </p>
        </div>
        <div className="py-6 sm:pl-6">
          <p className="text-xs text-stone-muted">Completed Orders</p>
          <p className="mt-1 font-mono text-3xl font-medium text-charcoal tabular-nums">
            {activeUser.orders.length}
          </p>
        </div>
      </div>

      {/* Saved Coupons Section */}
      <div className="mt-12">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold text-charcoal">
              My Quiz Reward Coupons
            </h2>
            <p className="mt-1 text-xs text-stone-muted">
              Single-use 10% bridal discounts unlocked through the Traditional Jewelry Quiz.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="inline-flex cursor-pointer items-center gap-1.5 border-b border-charcoal/40 pb-0.5 text-xs font-medium text-charcoal hover:border-maroon hover:text-maroon"
          >
            {activeUser.lastQuizScore
              ? `Last score: ${activeUser.lastQuizScore.score}/${activeUser.lastQuizScore.total} — Retake Quiz`
              : 'Take Heritage Quiz'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {activeUser.coupons.length === 0 ? (
          <div className="mt-5 border border-hairline bg-linen px-6 py-8">
            <p className="text-sm text-charcoal">
              You have not earned a quiz coupon yet.
            </p>
            <p className="mt-1 text-xs text-stone-muted">
              Score 4 out of 5 on the Traditional Jewelry Quiz to unlock a personal 10% discount code.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {activeUser.coupons.map((coupon) => {
              const expired = new Date(coupon.expiresAt).getTime() < Date.now();
              const statusLabel = coupon.used
                ? `Used${coupon.usedOnOrderId ? ` · Order ${coupon.usedOnOrderId}` : ''}`
                : expired
                  ? 'Expired'
                  : 'Available for Checkout';
              return (
                <div
                  key={coupon.code}
                  className="flex flex-col justify-between border border-hairline bg-ivory p-6"
                >
                  <div>
                    <p className="text-xs text-stone-muted">
                      <span>{coupon.discountPercent}% Off Order</span>
                      <span aria-hidden="true"> · </span>
                      <span>{statusLabel}</span>
                    </p>
                    <p
                      className={`mt-2 font-mono text-2xl font-medium tracking-wider ${
                        coupon.used || expired ? 'text-stone-muted line-through' : 'text-maroon'
                      }`}
                    >
                      {coupon.code}
                    </p>
                    <p className="mt-2 text-xs text-stone-muted tabular-nums">
                      Quiz score {coupon.quizScore}/{coupon.quizTotal} · Expires{' '}
                      {new Date(coupon.expiresAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </p>
                  </div>

                  {!coupon.used && !expired && (
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopy(coupon.code)}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-hairline px-3.5 text-xs font-medium text-charcoal hover:border-charcoal"
                      >
                        {copiedCode === coupon.code ? (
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
                        onClick={() => onNavigate('collection')}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-maroon px-4 text-xs font-medium text-ivory hover:bg-maroon-dark"
                      >
                        Shop Collection
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Wishlist Snapshot */}
      <div className="mt-12 border-t border-hairline pt-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-charcoal">
            Wishlist Snapshot
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('wishlist')}
            className="cursor-pointer border-b border-charcoal/40 pb-0.5 text-xs font-medium text-charcoal hover:border-maroon hover:text-maroon"
          >
            Manage Wishlist
          </button>
        </div>

        {savedWishlistItems.length === 0 ? (
          <p className="mt-4 text-sm text-stone-muted">
            No items saved yet. Browse the collection and tap the heart icon on favorite pieces.
          </p>
        ) : (
          <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
            {savedWishlistItems.slice(0, 5).map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4 py-3.5 text-sm"
              >
                <div>
                  <p className="font-medium text-charcoal">{item.name}</p>
                  <p className="text-xs text-stone-muted">
                    {item.category} · {item.purity}
                  </p>
                </div>
                <p className="font-mono text-charcoal tabular-nums">
                  {formatInr(item.priceInr)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Order History Table */}
      <div className="mt-12 border-t border-hairline pt-10">
        <h2 className="font-display text-3xl font-semibold text-charcoal">
          Order History
        </h2>

        {activeUser.orders.length === 0 ? (
          <p className="mt-4 text-sm text-stone-muted">
            Your completed orders will appear here with full coupon and GST breakdowns.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto border-y border-hairline">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs text-stone-muted">
                  <th className="py-3 pr-4 font-medium">Order ID</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Items</th>
                  <th className="py-3 px-4 font-medium">Coupon</th>
                  <th className="py-3 px-4 text-right font-medium">Total</th>
                  <th className="py-3 pl-4 text-right font-medium">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {activeUser.orders.map((order) => {
                  const isOpen = expandedOrderId === order.id;
                  return (
                    <Fragment key={order.id}>
                      <tr className="align-middle">
                        <td className="py-4 pr-4 font-mono text-xs font-medium text-charcoal">
                          {order.id}
                        </td>
                        <td className="py-4 px-4 text-xs text-stone-muted tabular-nums">
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </td>
                        <td className="py-4 px-4 text-xs text-charcoal tabular-nums">
                          {order.items.reduce((s, i) => s + i.quantity, 0)} piece(s)
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-stone-muted">
                          {order.couponCode ?? '—'}
                        </td>
                        <td className="py-4 px-4 text-right font-mono text-xs font-medium text-charcoal tabular-nums">
                          {formatInr(order.totalInr)}
                        </td>
                        <td className="py-4 pl-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedOrderId(isOpen ? null : order.id)
                            }
                            className="cursor-pointer border-b border-charcoal/30 pb-0.5 text-xs text-charcoal hover:border-maroon hover:text-maroon"
                          >
                            {isOpen ? 'Hide' : 'Details'}
                          </button>
                        </td>
                      </tr>
                      {isOpen && (
                        <tr key={`${order.id}-details`} className="bg-linen">
                          <td colSpan={6} className="px-4 py-4 text-xs">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                              <div>
                                <p className="font-semibold text-charcoal">Items</p>
                                <ul className="mt-1 space-y-1 text-stone-muted">
                                  {order.items.map((item) => (
                                    <li key={`${item.productId}-${item.variant}`}>
                                      {item.name} ({item.variant}) × {item.quantity}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="space-y-1 sm:text-right">
                                <p className="font-semibold text-charcoal">
                                  {order.paymentMethod} · {order.status}
                                </p>
                                <p className="text-stone-muted tabular-nums">
                                  Subtotal {formatInr(order.subtotalInr)} · Discount{' '}
                                  -{formatInr(order.discountInr)} · GST{' '}
                                  {formatInr(order.gstInr)}
                                </p>
                                <p className="text-stone-muted">
                                  {order.shipping.address}, {order.shipping.city}{' '}
                                  {order.shipping.postalCode}
                                </p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
