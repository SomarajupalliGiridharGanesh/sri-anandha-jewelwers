import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { formatInr, JEWELRY_CATALOG } from '../data/catalog';
import { JewelryItem, PageView, UserAccount } from '../types';
import { AuthPanel } from './AuthPanel';
import { JewelryVisual } from './JewelryVisual';

interface WishlistViewProps {
  activeUser: UserAccount | null;
  wishlist: string[];
  onRegister: (
    fullName: string,
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onLogin: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onSelectItem: (item: JewelryItem) => void;
  onRemoveWishlist: (productId: string) => void;
  onMoveToBag: (item: JewelryItem) => void;
  onNavigate: (page: PageView) => void;
}

export function WishlistView({
  activeUser,
  wishlist,
  onRegister,
  onLogin,
  onSelectItem,
  onRemoveWishlist,
  onMoveToBag,
  onNavigate
}: WishlistViewProps) {
  if (!activeUser) {
    return (
      <AuthPanel
        reason="Sign in or create an account to save heirloom wedding jewelry to your private Wishlist and access it whenever you return."
        onRegister={onRegister}
        onLogin={onLogin}
      />
    );
  }

  const savedItems = JEWELRY_CATALOG.filter((item) => wishlist.includes(item.id));

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-medium tracking-wide text-gold">
          Saved Favorites · {activeUser.fullName}
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          Your Wishlist
        </h1>
        <p className="mt-2 text-sm text-stone-muted tabular-nums">
          {savedItems.length} piece(s) saved for consideration
        </p>
      </div>

      {savedItems.length === 0 ? (
        <div className="mt-10 border border-hairline bg-linen px-6 py-16 text-center">
          <Heart className="mx-auto h-9 w-9 text-stone-muted/50" aria-hidden="true" />
          <p className="mt-4 font-display text-2xl text-charcoal">
            Your wishlist is empty
          </p>
          <p className="mt-2 text-sm text-stone-muted">
            Select the heart icon on any bridal piece to keep it saved under your account.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('collection')}
            className="mt-6 cursor-pointer bg-maroon px-6 py-2.5 text-xs font-medium tracking-wide text-ivory hover:bg-maroon-dark"
          >
            Browse Collection
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {savedItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col border border-hairline bg-ivory"
            >
              <button
                type="button"
                onClick={() => onSelectItem(item)}
                className="aspect-[4/3] w-full cursor-pointer overflow-hidden bg-linen text-left"
              >
                <JewelryVisual item={item} />
              </button>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-stone-muted">
                  <span>{item.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{item.weightGrams.toFixed(1)} g</span>
                </p>
                <button
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className="mt-1 cursor-pointer text-left font-display text-xl font-semibold text-charcoal hover:text-maroon"
                >
                  {item.name}
                </button>
                <p className="mt-2 font-mono text-[15px] font-medium text-charcoal tabular-nums">
                  {formatInr(item.priceInr)}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => onMoveToBag(item)}
                    className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 bg-maroon px-4 text-xs font-medium text-ivory transition-colors hover:bg-maroon-dark"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name} from wishlist`}
                    onClick={() => onRemoveWishlist(item.id)}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-hairline text-stone-muted transition-colors hover:border-maroon hover:text-maroon"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
