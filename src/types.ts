export type PageView =
  | 'home'
  | 'collection'
  | 'wishlist'
  | 'quiz'
  | 'checkout'
  | 'dashboard'
  | 'edit'
  | 'blueprint';

export type JewelryCategory =
  | 'All'
  | 'Harams'
  | 'Chokers'
  | 'Earrings'
  | 'Bangles'
  | 'Oddiyanam'
  | 'Bridal Sets'
  | 'Headpieces'
  | 'Armlets'
  | 'Rings'
  | 'Anklets'
  | 'Necklaces'
  | 'Addigai'
  | 'Chandbalis'
  | 'Stud Earrings'
  | 'Drop Earrings'
  | 'Ear Cuffs'
  | 'Kada Bracelets'
  | 'Bracelets'
  | 'Engagement Rings'
  | 'Pendants'
  | 'Gold Chains'
  | 'Vaddanam'
  | 'Vankis'
  | 'Maang Tikka'
  | 'Nethichutti'
  | 'Rakodi'
  | 'Jadai Accessories'
  | 'Nose Pins'
  | 'Other Ornaments';

export type SvgMotif =
  | 'mango'
  | 'mullai'
  | 'nethichutti'
  | 'haram'
  | 'nagapadam'
  | 'navaratna'
  | 'pearl'
  | 'choker'
  | 'chandbali'
  | 'studs'
  | 'bangle'
  | 'oddiyanam'
  | 'rakodi'
  | 'jadai'
  | 'ring'
  | 'anklet';

export interface JewelryItem {
  id: string;
  sku: string;
  name: string;
  category: Exclude<JewelryCategory, 'All'>;
  priceInr: number;
  weightGrams: number;
  purity: string;
  origin: string;
  craft: string;
  stones: string;
  featured: boolean;
  availability: 'In Stock' | 'Made to Order' | 'Single Heirloom Piece';
  imageUrl?: string;
  imageKind?: 'photograph' | 'render';
  svgMotif?: SvgMotif;
  svgAccent?: 'ruby' | 'emerald' | 'pearl' | 'coral' | 'navaratna';
  lengthOptions: string[];
  description: string;
  symbolism: string;
  subcategory?: string;
  collection?: string;
  tags?: string[];
  images?: string[];
  imageSrcSet?: string;
  modelUrl?: string;
  demonstration?: boolean;
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

export interface CouponRecord {
  code: string;
  discountPercent: number;
  earnedAt: string;
  expiresAt: string;
  quizScore: number;
  quizTotal: number;
  used: boolean;
  usedOnOrderId?: string;
}

export interface OrderRecord {
  id: string;
  userId: string;
  createdAt: string;
  items: {
    productId: string;
    name: string;
    sku: string;
    variant: string;
    quantity: number;
    unitPriceInr: number;
  }[];
  subtotalInr: number;
  couponCode?: string;
  discountInr: number;
  gstInr: number;
  totalInr: number;
  paymentMethod: 'Showroom Reserve & Pay' | 'Insured Bank Transfer / Card';
  shipping: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  status: 'Confirmed' | 'Preparing Shipment';
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
  wishlist: string[];
  cart: CartItem[];
  coupons: CouponRecord[];
  orders: OrderRecord[];
  lastQuizScore?: {
    score: number;
    total: number;
    completedAt: string;
    passed: boolean;
  };
}

export interface StoreState {
  users: UserAccount[];
  activeUserId: string | null;
  guestCart: CartItem[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  heritageNote: string;
}
