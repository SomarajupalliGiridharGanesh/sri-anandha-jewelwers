/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { JewelryItem, PageView } from './types';
import { useStore } from './store/useStore';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CollectionView } from './components/CollectionView';
import { BagDrawer } from './components/BagDrawer';
import { ProductModal } from './components/ProductModal';
import { findEdit } from './data/edits';
import { CollectionStoryView } from './components/CollectionStoryView';

const WishlistView = lazy(() => import('./components/WishlistView').then(m => ({ default: m.WishlistView })));
const QuizView = lazy(() => import('./components/QuizView').then(m => ({ default: m.QuizView })));
const CheckoutView = lazy(() => import('./components/CheckoutView').then(m => ({ default: m.CheckoutView })));
const DashboardView = lazy(() => import('./components/DashboardView').then(m => ({ default: m.DashboardView })));
const BlueprintView = lazy(() => import('./components/BlueprintView').then(m => ({ default: m.BlueprintView })));
const pages: PageView[] = ['home', 'collection', 'wishlist', 'quiz', 'checkout', 'dashboard', 'blueprint'];
function pageFromHash(): PageView {
  if (window.location.hash.startsWith('#edit/')) return findEdit(window.location.hash.slice(6)) ? 'edit' : 'home';
  const page = window.location.hash.slice(1) as PageView;
  return pages.includes(page) ? page : 'home';
}

export default function App() {
  const store = useStore();
  const [activePage, setActivePage] = useState<PageView>(pageFromHash);
  const [collectionCategory, setCollectionCategory] = useState('All');
  const [collectionSearch, setCollectionSearch] = useState('');
  const [collectionEdit, setCollectionEdit] = useState('');
  const [editSlug, setEditSlug] = useState(() => window.location.hash.startsWith('#edit/') ? window.location.hash.slice(6) : '');
  const [collectionKey, setCollectionKey] = useState(0);
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<JewelryItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onHistory = () => {
      setActivePage(pageFromHash());
      setEditSlug(window.location.hash.startsWith('#edit/') ? window.location.hash.slice(6) : '');
      setCollectionEdit('');
      setSelectedProduct(null);
      setBagOpen(false);
    };
    window.addEventListener('popstate', onHistory);
    return () => window.removeEventListener('popstate', onHistory);
  }, []);

  const showNotice = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  }, []);

  const navigate = useCallback((page: PageView) => {
    setActivePage(page);
    setSelectedProduct(null);
    setBagOpen(false);
    if (page === 'collection') {
      setCollectionCategory('All');
      setCollectionSearch('');
      setCollectionEdit('');
      setCollectionKey(k => k + 1);
    }
    if (window.location.hash !== `#${page}`) window.history.pushState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openEdit = (slug: string) => {
    if (!findEdit(slug)) return;
    setEditSlug(slug);
    setActivePage('edit');
    setSelectedProduct(null);
    setBagOpen(false);
    window.history.pushState(null, '', `#edit/${slug}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const browseEdit = (slug: string) => {
    navigate('collection');
    setCollectionEdit(slug);
  };

  const openSearch = () => {
    navigate('collection');
    window.setTimeout(() => document.querySelector<HTMLInputElement>('input[aria-label="Search collection"]')?.focus(), 80);
  };
  const openCraft = () => {
    navigate('home');
    window.setTimeout(() => document.getElementById('our-craft')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    }), 100);
  };

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const res = store.toggleWishlist(productId);
      if (res.requiresAuth) {
        setSelectedProduct(null);
        navigate('dashboard');
        showNotice('Please sign in to save items to your Wishlist.');
        return;
      }
      showNotice(res.saved ? 'Saved to your Wishlist.' : 'Removed from your Wishlist.');
    },
    [navigate, showNotice, store]
  );

  const handleQuickAdd = useCallback(
    (item: JewelryItem) => {
      store.addToCart(item.id, item.lengthOptions[0] ?? 'Standard', 1);
      showNotice(`${item.name} added to your bag.`);
    },
    [showNotice, store]
  );

  const handleMoveToBag = useCallback(
    (item: JewelryItem) => {
      store.addToCart(item.id, item.lengthOptions[0] ?? 'Standard', 1);
      store.toggleWishlist(item.id);
      setBagOpen(true);
      showNotice(`${item.name} moved to your bag.`);
    },
    [showNotice, store]
  );

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
      <Header
        activePage={activePage}
        onNavigate={navigate}
        cartCount={store.cartCount}
        onOpenBag={() => setBagOpen(true)}
        onSearch={openSearch}
        onCraft={openCraft}
        onOpenEdit={openEdit}
      />

      <main className={`flex-1 page-enter page-${activePage}`} key={activePage}>
        <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
        {activePage === 'home' && (
          <HomeView
            wishlist={store.wishlist}
            onNavigate={navigate}
            onSelectItem={setSelectedProduct}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={handleQuickAdd}
            onOpenEdit={openEdit}
          />
        )}

        {activePage === 'collection' && (
          <CollectionView
            key={collectionKey}
            wishlist={store.wishlist}
            initialCategory={collectionCategory}
            initialSearch={collectionSearch}
            initialEdit={collectionEdit}
            onSelectItem={setSelectedProduct}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {activePage === 'edit' && findEdit(editSlug) && <CollectionStoryView key={editSlug}
          edit={findEdit(editSlug)!} wishlist={store.wishlist}
          onBack={() => navigate('collection')} onOpenEdit={openEdit} onBrowse={browseEdit}
          onSelectItem={setSelectedProduct} onToggleWishlist={handleToggleWishlist} onQuickAdd={handleQuickAdd}/>}

        {activePage === 'wishlist' && (
          <WishlistView
            activeUser={store.activeUser}
            wishlist={store.wishlist}
            onRegister={store.register}
            onLogin={store.login}
            onSelectItem={setSelectedProduct}
            onRemoveWishlist={handleToggleWishlist}
            onMoveToBag={handleMoveToBag}
            onNavigate={navigate}
          />
        )}

        {activePage === 'quiz' && (
          <QuizView
            activeUser={store.activeUser}
            onRecordResult={store.recordQuizResult}
            onNavigate={navigate}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutView
            activeUser={store.activeUser}
            cart={store.cart}
            activeCoupon={store.activeCoupon}
            onRegister={store.register}
            onLogin={store.login}
            onValidateCoupon={store.validateCoupon}
            onPlaceOrder={store.placeOrder}
            onNavigate={navigate}
          />
        )}

        {activePage === 'dashboard' && (
          <DashboardView
            activeUser={store.activeUser}
            onRegister={store.register}
            onLogin={store.login}
            onLogout={() => {
              store.logout();
              showNotice('You have signed out.');
            }}
            onNavigate={navigate}
          />
        )}

        {activePage === 'blueprint' && <BlueprintView />}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} onCraft={openCraft} onOpenEdit={openEdit} />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        cart={store.cart}
        subtotal={store.cartSubtotal}
        activeCoupon={store.activeCoupon}
        onUpdateQty={store.updateCartQuantity}
        onRemove={store.removeFromCart}
        onProceedCheckout={() => navigate('checkout')}
        onExplore={() => navigate('collection')}
      />

      <ProductModal
        item={selectedProduct}
        onSelectItem={setSelectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={
          selectedProduct ? store.wishlist.includes(selectedProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={(id, variant, qty) => {
          store.addToCart(id, variant, qty);
          showNotice('Added to your shopping bag.');
        }}
      />

      {/* Quiet Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 bg-charcoal px-5 py-3 text-xs font-medium text-ivory shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
