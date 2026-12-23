import { useState, FormEvent } from 'react';
import { CheckCircle2, Tag } from 'lucide-react';
import { formatInr, JEWELRY_CATALOG } from '../data/catalog';
import {
  CartItem,
  CouponRecord,
  OrderRecord,
  PageView,
  UserAccount
} from '../types';
import { AuthPanel } from './AuthPanel';

interface CheckoutViewProps {
  activeUser: UserAccount | null;
  cart: CartItem[];
  activeCoupon: CouponRecord | null;
  onRegister: (
    fullName: string,
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onLogin: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onValidateCoupon: (
    code: string
  ) => { valid: boolean; coupon?: CouponRecord; error?: string };
  onPlaceOrder: (payload: {
    shipping: OrderRecord['shipping'];
    paymentMethod: OrderRecord['paymentMethod'];
    couponCode?: string;
  }) => { ok: boolean; order?: OrderRecord; error?: string };
  onNavigate: (page: PageView) => void;
}

export function CheckoutView({
  activeUser,
  cart,
  activeCoupon,
  onRegister,
  onLogin,
  onValidateCoupon,
  onPlaceOrder,
  onNavigate
}: CheckoutViewProps) {
  const [fullName, setFullName] = useState(activeUser?.fullName ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Chennai');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<OrderRecord['paymentMethod']>('Showroom Reserve & Pay');

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<CouponRecord | null>(null);
  const [couponError, setCouponError] = useState('');
  const [orderError, setOrderError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!activeUser) {
    return (
      <AuthPanel
        reason="Please sign in or create an account before completing checkout. Any items currently in your shopping bag will be merged automatically."
        onRegister={onRegister}
        onLogin={onLogin}
      />
    );
  }

  if (confirmedOrder) {
    return (
      <section className="mx-auto max-w-[780px] px-6 py-14 lg:py-20">
        <div className="border border-hairline bg-ivory p-8 sm:p-10">
          <div className="flex items-center gap-3 text-maroon">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide">
              Demo reservation {confirmedOrder.id} saved
            </p>
          </div>
          <h1 className="mt-3 font-display text-4xl font-semibold text-charcoal">
            Reservation saved, {confirmedOrder.shipping.fullName}
          </h1>
          <p className="mt-2 text-sm text-stone-muted">
            Your demonstration receipt is saved to this browser’s dashboard.
            No payment was taken or shipment scheduled.
          </p>

          <dl className="mt-8 divide-y divide-hairline border-y border-hairline text-sm">
            {confirmedOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <dt className="text-charcoal">
                  {item.name}{' '}
                  <span className="text-xs text-stone-muted">
                    ({item.variant} × {item.quantity})
                  </span>
                </dt>
                <dd className="font-mono text-charcoal tabular-nums">
                  {formatInr(item.unitPriceInr * item.quantity)}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between text-stone-muted">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">
                {formatInr(confirmedOrder.subtotalInr)}
              </span>
            </div>
            {confirmedOrder.discountInr > 0 && (
              <div className="flex justify-between text-maroon">
                <span>
                  Quiz Coupon Discount ({confirmedOrder.couponCode})
                </span>
                <span className="font-mono tabular-nums">
                  -{formatInr(confirmedOrder.discountInr)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-stone-muted">
              <span>GST (3%)</span>
              <span className="font-mono tabular-nums">
                {formatInr(confirmedOrder.gstInr)}
              </span>
            </div>
            <div className="flex justify-between border-t border-hairline pt-3 text-base font-semibold text-charcoal">
              <span>Total Payable</span>
              <span className="font-mono tabular-nums">
                {formatInr(confirmedOrder.totalInr)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="h-11 cursor-pointer bg-maroon px-6 text-xs font-medium tracking-wide text-ivory hover:bg-maroon-dark"
            >
              View Order on Dashboard
            </button>
            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="h-11 cursor-pointer border border-hairline px-6 text-xs font-medium text-charcoal hover:border-charcoal"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-[780px] px-6 py-16 text-center">
        <h1 className="font-display text-4xl font-semibold text-charcoal">
          Your shopping bag is empty
        </h1>
        <p className="mt-2 text-sm text-stone-muted">
          Add heirloom jewelry pieces to proceed to checkout.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('collection')}
          className="mt-6 h-11 cursor-pointer bg-maroon px-7 text-sm font-medium text-ivory hover:bg-maroon-dark"
        >
          Browse Collection
        </button>
      </section>
    );
  }

  const itemized = cart
    .map((entry) => {
      const product = JEWELRY_CATALOG.find((p) => p.id === entry.productId);
      return product ? { ...entry, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = itemized.reduce(
    (sum, e) => sum + e.product.priceInr * e.quantity,
    0
  );
  const discount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.discountPercent) / 100)
    : 0;
  const taxable = Math.max(0, subtotal - discount);
  const gst = Math.round(taxable * 0.03);
  const total = taxable + gst;

  const applyCouponCode = (rawCode: string) => {
    setCouponError('');
    const check = onValidateCoupon(rawCode);
    if (!check.valid || !check.coupon) {
      setAppliedCoupon(null);
      setCouponError(check.error ?? 'Coupon could not be applied.');
    } else {
      setCouponInput(check.coupon.code);
      setAppliedCoupon(check.coupon);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setOrderError('');
    if (!fullName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setOrderError('Please complete all required delivery details.');
      return;
    }

    const res = onPlaceOrder({
      shipping: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim() || 'Chennai',
        postalCode: postalCode.trim()
      },
      paymentMethod,
      couponCode: appliedCoupon?.code
    });

    if (!res.ok || !res.order) {
      setOrderError(res.error ?? 'Could not complete your order.');
    } else {
      setConfirmedOrder(res.order);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-medium tracking-wide text-gold">
          Checkout · Signed in as {activeUser.email}
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          Demo Reservation Checkout
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        {/* Left: Delivery & Payment Details */}
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              01. Customer Verification & Delivery
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="ship-name" className="block text-xs font-medium text-charcoal">
                  Full Name
                </label>
                <input
                  id="ship-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ship-phone" className="block text-xs font-medium text-charcoal">
                  Mobile Number
                </label>
                <input
                  id="ship-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98400 00000"
                  className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ship-postal" className="block text-xs font-medium text-charcoal">
                  Postal Code
                </label>
                <input
                  id="ship-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="600004"
                  className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ship-address" className="block text-xs font-medium text-charcoal">
                  Street Address
                </label>
                <input
                  id="ship-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat, building, street name"
                  className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ship-city" className="block text-xs font-medium text-charcoal">
                  City & State
                </label>
                <input
                  id="ship-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-charcoal focus:border-maroon focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-hairline pt-8">
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              02. Reservation Preference
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(['Showroom Reserve & Pay', 'Insured Bank Transfer / Card'] as const).map(
                (method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`cursor-pointer border px-4 py-3.5 text-left text-sm transition-colors ${
                      paymentMethod === method
                        ? 'border-maroon bg-maroon/5 font-medium text-maroon'
                        : 'border-hairline bg-ivory text-charcoal hover:border-charcoal'
                    }`}
                  >
                    {method === 'Showroom Reserve & Pay' ? 'Showroom reservation' : 'Bank transfer / card preference'}
                  </button>
                )
              )}
            </div>
            <p className="mt-3 text-xs text-stone-muted">
              No real card charge occurs in this exhibition store. Orders save
              directly to your profile receipt log.
            </p>
          </div>
        </div>

        {/* Right: Order Summary & Coupon */}
        <aside className="border border-hairline bg-linen p-6 sm:p-8 lg:col-span-5 lg:self-start">
          <h2 className="font-display text-2xl font-semibold text-charcoal">
            Order Summary
          </h2>

          <ul className="mt-5 divide-y divide-hairline border-b border-hairline">
            {itemized.map((entry) => (
              <li
                key={`${entry.productId}-${entry.variant}`}
                className="flex items-start justify-between gap-4 py-3.5 text-sm"
              >
                <div>
                  <p className="font-medium text-charcoal">{entry.product.name}</p>
                  <p className="text-xs text-stone-muted">
                    {entry.variant} · Qty {entry.quantity}
                  </p>
                </div>
                <p className="font-mono text-charcoal tabular-nums">
                  {formatInr(entry.product.priceInr * entry.quantity)}
                </p>
              </li>
            ))}
          </ul>

          {/* Coupon Entry */}
          <div className="mt-6">
            <label
              htmlFor="coupon-code"
              className="flex items-center gap-1.5 text-xs font-medium text-charcoal"
            >
              <Tag className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              Heritage Quiz Coupon
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="coupon-code"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="ANANDHA10-XXXX"
                className="h-10 flex-1 border border-hairline bg-ivory px-3 font-mono text-xs uppercase text-charcoal focus:border-maroon focus:outline-none"
              />
              <button
                type="button"
                onClick={() => applyCouponCode(couponInput)}
                className="h-10 cursor-pointer border border-charcoal bg-ivory px-4 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                Apply
              </button>
            </div>

            {activeCoupon && !appliedCoupon && (
              <button
                type="button"
                onClick={() => applyCouponCode(activeCoupon.code)}
                className="mt-2 cursor-pointer text-xs text-maroon underline underline-offset-4 hover:text-maroon-dark"
              >
                Apply saved coupon {activeCoupon.code} ({activeCoupon.discountPercent}% off)
              </button>
            )}

            {appliedCoupon && (
              <div className="mt-2 flex items-center justify-between text-xs text-maroon">
                <span>
                  Applied <strong className="font-mono">{appliedCoupon.code}</strong> (10% off)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAppliedCoupon(null);
                    setCouponInput('');
                    setCouponError('');
                  }}
                  className="cursor-pointer underline"
                >
                  Remove
                </button>
              </div>
            )}

            {couponError && (
              <p role="alert" className="mt-2 text-xs font-medium text-maroon">
                {couponError}
              </p>
            )}
          </div>

          {/* Calculation Breakdown */}
          <div className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-sm">
            <div className="flex justify-between text-stone-muted">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">{formatInr(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-maroon">
                <span>Quiz Coupon Discount (10%)</span>
                <span className="font-mono tabular-nums">-{formatInr(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-muted">
              <span>GST (3%)</span>
              <span className="font-mono tabular-nums">{formatInr(gst)}</span>
            </div>
            <div className="flex justify-between text-stone-muted">
              <span>Insured Bridal Delivery</span>
              <span className="text-charcoal">Complimentary</span>
            </div>
            <div className="flex justify-between border-t border-hairline pt-3 text-base font-semibold text-charcoal">
              <span>Total Amount</span>
              <span className="font-mono tabular-nums">{formatInr(total)}</span>
            </div>
          </div>

          {orderError && (
            <p
              role="alert"
              className="mt-4 border border-maroon/35 bg-maroon/5 px-3 py-2 text-xs font-medium text-maroon"
            >
              {orderError}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 h-11 w-full cursor-pointer bg-maroon text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-maroon-dark"
          >
            Save demo reservation · {formatInr(total)}
          </button>
        </aside>
      </form>
    </section>
  );
}
