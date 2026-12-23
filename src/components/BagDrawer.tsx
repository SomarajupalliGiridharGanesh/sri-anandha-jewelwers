import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, CouponRecord } from '../types';
import { formatInr, JEWELRY_CATALOG } from '../data/catalog';
import { JewelryVisual } from './JewelryVisual';
import { useDialog } from '../hooks/useDialog';

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  subtotal: number;
  activeCoupon: CouponRecord | null;
  onUpdateQty: (productId: string, variant: string, qty: number) => void;
  onRemove: (productId: string, variant: string) => void;
  onProceedCheckout: () => void;
  onExplore: () => void;
}

export function BagDrawer({
  open,
  onClose,
  cart,
  subtotal,
  activeCoupon,
  onUpdateQty,
  onRemove,
  onProceedCheckout,
  onExplore
}: BagDrawerProps) {
  const dialog = useDialog<HTMLDivElement>(open, onClose);
  if (!open) return null;

  return (
    <div
      ref={dialog}
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="drawer-panel relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Shopping Bag
            </h2>
            <p className="text-xs text-stone-muted tabular-nums">
              {cart.reduce((s, i) => s + i.quantity, 0)} item(s) selected
            </p>
          </div>
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={onClose}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-stone-muted transition-colors hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-parchment" aria-hidden="true" />
              <p className="mt-4 font-display text-2xl text-charcoal">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-stone-muted">
                Browse our 22K bridal collection to save heirloom pieces for checkout.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExplore();
                }}
                className="mt-6 cursor-pointer bg-maroon px-6 py-2.5 text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-maroon-dark"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {cart.map((entry) => {
                const product = JEWELRY_CATALOG.find((p) => p.id === entry.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${entry.productId}-${entry.variant}`}
                    className="flex gap-4 py-5 first:pt-0"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden bg-linen">
                      <JewelryVisual item={product} />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-display text-lg font-semibold leading-snug text-charcoal">
                            {product.name}
                          </p>
                          <p className="mt-0.5 text-xs text-stone-muted">
                            {entry.variant}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${product.name}`}
                          onClick={() => onRemove(entry.productId, entry.variant)}
                          className="cursor-pointer p-1 text-stone-muted transition-colors hover:text-maroon"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-hairline bg-ivory">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              onUpdateQty(entry.productId, entry.variant, entry.quantity - 1)
                            }
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-charcoal hover:bg-linen"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[2rem] text-center font-mono text-xs tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              onUpdateQty(entry.productId, entry.variant, entry.quantity + 1)
                            }
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-charcoal hover:bg-linen"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="font-mono text-sm font-medium text-charcoal tabular-nums">
                          {formatInr(product.priceInr * entry.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-hairline bg-linen px-6 py-5">
            {activeCoupon && (
              <p className="mb-3 text-xs text-maroon">
                Active reward coupon ready:{' '}
                <span className="font-mono font-medium">{activeCoupon.code}</span> (
                {activeCoupon.discountPercent}% off at checkout)
              </p>
            )}
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-stone-muted">Subtotal</span>
              <span className="font-mono text-lg font-medium text-charcoal tabular-nums">
                {formatInr(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-stone-muted">
              3% GST and optional 10% quiz coupon calculated at checkout. Insured bridal shipping is complimentary.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedCheckout();
              }}
              className="mt-4 h-11 w-full cursor-pointer bg-maroon text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-maroon-dark"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
