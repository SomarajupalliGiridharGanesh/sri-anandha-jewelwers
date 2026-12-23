import { useEffect, useState, useCallback } from 'react';
import {
  CartItem,
  CouponRecord,
  OrderRecord,
  StoreState,
  UserAccount
} from '../types';
import { JEWELRY_CATALOG } from '../data/catalog';
import { QUIZ_DISCOUNT_PERCENT, QUIZ_PASS_SCORE } from '../data/quiz';

const STORAGE_KEY = 'sri_anandha_jewelers_store_v1';

const DEFAULT_STATE: StoreState = {
  users: [],
  activeUserId: null,
  guestCart: []
};

async function sha256Hex(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic digest if Web Crypto is unavailable
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function generateSalt(): string {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const bytes = new Uint8Array(12);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return Math.random().toString(36).slice(2, 14);
}

function generateCouponCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `ANANDHA10-${suffix}`;
}

function loadInitialState(): StoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as StoreState;
    if (!Array.isArray(parsed.users) || !Array.isArray(parsed.guestCart)) {
      return DEFAULT_STATE;
    }
    return parsed;
  } catch {
    return DEFAULT_STATE;
  }
}

function mergeCartItems(base: CartItem[], incoming: CartItem[]): CartItem[] {
  const map = new Map<string, CartItem>();
  for (const item of base) {
    map.set(`${item.productId}::${item.variant}`, { ...item });
  }
  for (const item of incoming) {
    const key = `${item.productId}::${item.variant}`;
    const existing = map.get(key);
    if (existing) {
      map.set(key, {
        ...existing,
        quantity: Math.min(10, existing.quantity + item.quantity)
      });
    } else {
      map.set(key, { ...item });
    }
  }
  return Array.from(map.values());
}

export function useStore() {
  const [state, setState] = useState<StoreState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const activeUser: UserAccount | null =
    state.users.find((u) => u.id === state.activeUserId) ?? null;

  const cart: CartItem[] = activeUser ? activeUser.cart : state.guestCart;
  const wishlist: string[] = activeUser ? activeUser.wishlist : [];

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const product = JEWELRY_CATALOG.find((p) => p.id === item.productId);
    return sum + (product ? product.priceInr * item.quantity : 0);
  }, 0);

  const register = useCallback(
    async (
      fullName: string,
      email: string,
      password: string
    ): Promise<{ ok: boolean; error?: string }> => {
      const normalizedEmail = email.trim().toLowerCase();
      const trimmedName = fullName.trim();
      if (trimmedName.length < 2) {
        return { ok: false, error: 'Please enter your full name.' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters.' };
      }
      if (state.users.some((u) => u.email === normalizedEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }

      const salt = generateSalt();
      const passwordHash = await sha256Hex(`${salt}:${password}`);
      const newUser: UserAccount = {
        id: `usr_${Date.now().toString(36)}_${generateSalt().slice(0, 4)}`,
        fullName: trimmedName,
        email: normalizedEmail,
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
        wishlist: [],
        cart: [...state.guestCart],
        coupons: [],
        orders: []
      };

      setState((prev) => ({
        users: [...prev.users, newUser],
        activeUserId: newUser.id,
        guestCart: []
      }));
      return { ok: true };
    },
    [state.guestCart, state.users]
  );

  const login = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ ok: boolean; error?: string }> => {
      const normalizedEmail = email.trim().toLowerCase();
      const user = state.users.find((u) => u.email === normalizedEmail);
      if (!user) {
        return { ok: false, error: 'No account found for that email address.' };
      }
      const attemptHash = await sha256Hex(`${user.salt}:${password}`);
      if (attemptHash !== user.passwordHash) {
        return { ok: false, error: 'Incorrect password. Please try again.' };
      }

      setState((prev) => ({
        users: prev.users.map((u) =>
          u.id === user.id
            ? { ...u, cart: mergeCartItems(u.cart, prev.guestCart) }
            : u
        ),
        activeUserId: user.id,
        guestCart: []
      }));
      return { ok: true };
    },
    [state.users]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeUserId: null
    }));
  }, []);

  const addToCart = useCallback(
    (productId: string, variant: string, quantity = 1) => {
      setState((prev) => {
        const incoming: CartItem[] = [{ productId, variant, quantity }];
        if (!prev.activeUserId) {
          return {
            ...prev,
            guestCart: mergeCartItems(prev.guestCart, incoming)
          };
        }
        return {
          ...prev,
          users: prev.users.map((u) =>
            u.id === prev.activeUserId
              ? { ...u, cart: mergeCartItems(u.cart, incoming) }
              : u
          )
        };
      });
    },
    []
  );

  const updateCartQuantity = useCallback(
    (productId: string, variant: string, nextQty: number) => {
      setState((prev) => {
        const updateList = (list: CartItem[]) =>
          nextQty <= 0
            ? list.filter(
                (item) => !(item.productId === productId && item.variant === variant)
              )
            : list.map((item) =>
                item.productId === productId && item.variant === variant
                  ? { ...item, quantity: Math.min(10, nextQty) }
                  : item
              );

        if (!prev.activeUserId) {
          return { ...prev, guestCart: updateList(prev.guestCart) };
        }
        return {
          ...prev,
          users: prev.users.map((u) =>
            u.id === prev.activeUserId ? { ...u, cart: updateList(u.cart) } : u
          )
        };
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string, variant: string) => {
    updateCartQuantity(productId, variant, 0);
  }, [updateCartQuantity]);

  const toggleWishlist = useCallback(
    (productId: string): { ok: boolean; saved: boolean; requiresAuth?: boolean } => {
      if (!activeUser) {
        return { ok: false, saved: false, requiresAuth: true };
      }
      const exists = activeUser.wishlist.includes(productId);
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => {
          if (u.id !== prev.activeUserId) return u;
          const nextWishlist = exists
            ? u.wishlist.filter((id) => id !== productId)
            : [...u.wishlist, productId];
          return { ...u, wishlist: nextWishlist };
        })
      }));
      return { ok: true, saved: !exists };
    },
    [activeUser]
  );

  const recordQuizResult = useCallback(
    (
      score: number,
      total: number
    ): { passed: boolean; coupon?: CouponRecord; alreadyHasActive?: boolean } => {
      const passed = score >= QUIZ_PASS_SCORE;
      if (!activeUser) {
        return { passed };
      }

      const existingActive = activeUser.coupons.find(
        (c) => !c.used && new Date(c.expiresAt).getTime() > Date.now()
      );
      let issuedCoupon: CouponRecord | undefined;

      if (passed && !existingActive) {
        const now = new Date();
        const expires = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
        issuedCoupon = {
          code: generateCouponCode(),
          discountPercent: QUIZ_DISCOUNT_PERCENT,
          earnedAt: now.toISOString(),
          expiresAt: expires.toISOString(),
          quizScore: score,
          quizTotal: total,
          used: false
        };
      }

      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => {
          if (u.id !== prev.activeUserId) return u;
          return {
            ...u,
            lastQuizScore: {
              score,
              total,
              completedAt: new Date().toISOString(),
              passed
            },
            coupons: issuedCoupon ? [issuedCoupon, ...u.coupons] : u.coupons
          };
        })
      }));

      return {
        passed,
        coupon: issuedCoupon ?? existingActive,
        alreadyHasActive: Boolean(passed && existingActive)
      };
    },
    [activeUser]
  );

  const validateCoupon = useCallback(
    (codeInput: string): { valid: boolean; coupon?: CouponRecord; error?: string } => {
      const cleaned = codeInput.trim().toUpperCase();
      if (!cleaned) return { valid: false, error: 'Please enter a coupon code.' };
      if (!activeUser) {
        return { valid: false, error: 'Please sign in to apply your personal coupon.' };
      }
      const coupon = activeUser.coupons.find((c) => c.code === cleaned);
      if (!coupon) {
        return {
          valid: false,
          error: 'Coupon code not found under your account. Earn one in the Heritage Quiz.'
        };
      }
      if (coupon.used) {
        return {
          valid: false,
          error: `This coupon was already redeemed${coupon.usedOnOrderId ? ` on order ${coupon.usedOnOrderId}` : ''}.`
        };
      }
      if (new Date(coupon.expiresAt).getTime() < Date.now()) {
        return { valid: false, error: 'This coupon has expired.' };
      }
      return { valid: true, coupon };
    },
    [activeUser]
  );

  const placeOrder = useCallback(
    (payload: {
      shipping: OrderRecord['shipping'];
      paymentMethod: OrderRecord['paymentMethod'];
      couponCode?: string;
    }): { ok: boolean; order?: OrderRecord; error?: string } => {
      if (!activeUser) {
        return { ok: false, error: 'Please sign in to complete your order.' };
      }
      if (activeUser.cart.length === 0) {
        return { ok: false, error: 'Your shopping bag is currently empty.' };
      }

      let appliedCoupon: CouponRecord | undefined;
      if (payload.couponCode && payload.couponCode.trim()) {
        const check = validateCoupon(payload.couponCode);
        if (!check.valid || !check.coupon) {
          return { ok: false, error: check.error ?? 'Invalid coupon code.' };
        }
        appliedCoupon = check.coupon;
      }

      const orderItems = activeUser.cart
        .map((c) => {
          const product = JEWELRY_CATALOG.find((p) => p.id === c.productId);
          if (!product) return null;
          return {
            productId: product.id,
            name: product.name,
            sku: product.sku,
            variant: c.variant,
            quantity: c.quantity,
            unitPriceInr: product.priceInr
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const subtotalInr = orderItems.reduce(
        (sum, item) => sum + item.unitPriceInr * item.quantity,
        0
      );
      const discountInr = appliedCoupon
        ? Math.round((subtotalInr * appliedCoupon.discountPercent) / 100)
        : 0;
      const taxableInr = Math.max(0, subtotalInr - discountInr);
      const gstInr = Math.round(taxableInr * 0.03);
      const totalInr = taxableInr + gstInr;
      const orderId = `SAJ-${Math.floor(1000 + Math.random() * 9000)}`;

      const order: OrderRecord = {
        id: orderId,
        userId: activeUser.id,
        createdAt: new Date().toISOString(),
        items: orderItems,
        subtotalInr,
        couponCode: appliedCoupon?.code,
        discountInr,
        gstInr,
        totalInr,
        paymentMethod: payload.paymentMethod,
        shipping: payload.shipping,
        status: 'Confirmed'
      };

      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => {
          if (u.id !== prev.activeUserId) return u;
          return {
            ...u,
            cart: [],
            orders: [order, ...u.orders],
            coupons: u.coupons.map((c) =>
              appliedCoupon && c.code === appliedCoupon.code
                ? { ...c, used: true, usedOnOrderId: orderId }
                : c
            )
          };
        })
      }));

      return { ok: true, order };
    },
    [activeUser, validateCoupon]
  );

  const activeCoupon =
    activeUser?.coupons.find(
      (c) => !c.used && new Date(c.expiresAt).getTime() > Date.now()
    ) ?? null;

  return {
    activeUser,
    cart,
    cartCount,
    cartSubtotal,
    wishlist,
    activeCoupon,
    register,
    login,
    logout,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    recordQuizResult,
    validateCoupon,
    placeOrder
  };
}
