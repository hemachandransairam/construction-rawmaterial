export type UserRole = 'customer' | 'admin';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Dispatched'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'razorpay' | 'manual_confirmation' | 'quote_request';

export type PaymentStatus =
  | 'unpaid'
  | 'pending_verification'
  | 'paid'
  | 'failed'
  | 'refunded';

export interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  role: UserRole;
  companyName?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  dimensions: string;
  measurementUnit: string;
  price: number;
  stockQuantity: number;
  isAvailable: boolean;
  imageUrl?: string;
}

export interface ProductImage {
  id: string;
  productId: string;
  imageUrl: string;
  altText: string;
  sortOrder: number;
}

export interface Product {
  id: string;
  categoryId: string;
  categorySlug: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  specifications: Record<string, string>;
  dimensions: string;
  measurementUnit: string;
  basePrice: number;
  stockQuantity: number;
  minOrderQty: number;
  isAvailable: boolean;
  isFeatured: boolean;
  images: ProductImage[];
  variants: ProductVariant[];
}

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  quantity: number;
}

export interface DeliveryRule {
  id: string;
  name: string;
  district: string;
  pincodePrefix: string;
  baseCharge: number;
  perUnitCharge: number;
  freeAboveAmount?: number;
  requiresConfirmation: boolean;
  notes: string;
  isActive: boolean;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId?: string;
  productName: string;
  variantName?: string;
  measurementUnit: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerMobile: string;
  customerEmail: string;
  deliveryAddress: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  deliveryInstructions: string;
  subtotal: number;
  deliveryCharge: number;
  deliveryConfirmed: boolean;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  adminNotes: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface QuoteRequest {
  id: string;
  userId?: string;
  name: string;
  phone: string;
  email: string;
  companyName: string;
  city: string;
  productInterest?: string;
  quantityRequired?: string;
  itemsSummary: string;
  message: string;
  status: 'new' | 'reviewed' | 'quoted' | 'closed';
  createdAt: string;
}

export interface HeroSlide {
  id: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaLink: string;
  imageUrl: string;
  badge: string;
}

export type ProjectCategory =
  | 'Residential Construction'
  | 'Commercial Construction'
  | 'Compound Wall Construction'
  | 'Infrastructure'
  | 'Concrete Applications';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  imageUrl: string;
  location?: string;
  isConfirmedProject: boolean;
}

export interface ResourceArticle {
  id: string;
  title: string;
  type: 'guide' | 'tip' | 'faq';
  summary: string;
  content: string;
}

export interface CompanySettings {
  name: string;
  fullName: string;
  tagline: string;
  brandStatement: string;
  phone: string;
  secondaryPhone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  gstNumber: string;
  mapsUrl: string;
  aboutStory: string;
  vision: string;
  mission: string;
  manufacturingSummary: string;
  aboutValues: string[];
  razorpayEnabled: boolean;
}
