import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  CartItem,
  Category,
  CompanySettings,
  DeliveryRule,
  HeroSlide,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductVariant,
  ProjectItem,
  QuoteRequest,
  ResourceArticle,
  UserProfile,
} from '../types';
import {
  DEFAULT_COMPANY_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_DELIVERY_RULES,
  INITIAL_HERO_SLIDES,
  INITIAL_PRODUCTS,
  INITIAL_PROJECTS,
  INITIAL_RESOURCES,
} from '../data/catalog';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { generateOrderNumber } from '../utils/format';

interface CheckoutPayload {
  customerName: string;
  customerMobile: string;
  customerEmail: string;
  deliveryAddress: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  deliveryInstructions: string;
  paymentMethod: PaymentMethod;
  deliveryCharge: number;
  deliveryConfirmed: boolean;
}

interface StoreContextValue {
  products: Product[];
  categories: Category[];
  deliveryRules: DeliveryRule[];
  companySettings: CompanySettings;
  heroSlides: HeroSlide[];
  projects: ProjectItem[];
  resources: ResourceArticle[];
  cart: CartItem[];
  orders: Order[];
  quoteRequests: QuoteRequest[];
  customers: UserProfile[];
  user: UserProfile | null;
  loading: boolean;
  supabaseLive: boolean;

  addToCart: (productId: string, variantId: string | undefined, quantity: number) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  updateCartVariant: (cartItemId: string, variantId: string) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  getCartDetails: () => {
    items: Array<{
      cartItem: CartItem;
      product: Product;
      variant?: ProductVariant;
      unitPrice: number;
      unit: string;
      subtotal: number;
    }>;
    subtotal: number;
    hasUnpricedItems: boolean;
    totalCount: number;
  };

  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    companyName?: string;
  }) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  demoAdminLogin: () => void;

  placeOrder: (payload: CheckoutPayload) => Promise<{ order?: Order; error?: string }>;
  submitQuoteRequest: (
    data: Omit<QuoteRequest, 'id' | 'status' | 'createdAt' | 'userId'>
  ) => Promise<{ error?: string }>;

  upsertProduct: (product: Product) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    deliveryCharge?: number,
    deliveryConfirmed?: boolean,
    adminNotes?: string
  ) => Promise<void>;
  updateDeliveryRule: (rule: DeliveryRule) => Promise<void>;
  updateCompanySettings: (settings: CompanySettings) => Promise<void>;
  updateQuoteStatus: (id: string, status: QuoteRequest['status']) => Promise<void>;
  updateHeroSlide: (slide: HeroSlide) => Promise<void>;
  upsertProject: (project: ProjectItem) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  upsertResource: (article: ResourceArticle) => Promise<void>;
  deleteResource: (id: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const LS_KEYS = {
  PRODUCTS: 'sm_products_v3',
  CATEGORIES: 'sm_categories_v3',
  CART: 'sm_cart_v2',
  ORDERS: 'sm_orders_v2',
  QUOTES: 'sm_quotes_v2',
  DELIVERY: 'sm_delivery_v2',
  SETTINGS: 'sm_settings_v4',
  SLIDES: 'sm_slides_v3',
  PROJECTS: 'sm_projects_v3',
  RESOURCES: 'sm_resources_v2',
  USER: 'sm_user_v2',
  CUSTOMERS: 'sm_customers_v2',
};

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    readLS(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [categories] = useState<Category[]>(() =>
    readLS(LS_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  );
  const [deliveryRules, setDeliveryRules] = useState<DeliveryRule[]>(() =>
    readLS(LS_KEYS.DELIVERY, INITIAL_DELIVERY_RULES)
  );
  const [companySettings, setCompanySettings] = useState<CompanySettings>(() =>
    readLS(LS_KEYS.SETTINGS, DEFAULT_COMPANY_SETTINGS)
  );
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(() =>
    readLS(LS_KEYS.SLIDES, INITIAL_HERO_SLIDES)
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    readLS(LS_KEYS.PROJECTS, INITIAL_PROJECTS)
  );
  const [resources, setResources] = useState<ResourceArticle[]>(() =>
    readLS(LS_KEYS.RESOURCES, INITIAL_RESOURCES)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readLS(LS_KEYS.CART, []));
  const [orders, setOrders] = useState<Order[]>(() => readLS(LS_KEYS.ORDERS, []));
  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>(() =>
    readLS(LS_KEYS.QUOTES, [])
  );
  const [customers, setCustomers] = useState<UserProfile[]>(() =>
    readLS(LS_KEYS.CUSTOMERS, [])
  );
  const [user, setUser] = useState<UserProfile | null>(() => readLS(LS_KEYS.USER, null));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.CART, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.QUOTES, JSON.stringify(quoteRequests));
  }, [quoteRequests]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.DELIVERY, JSON.stringify(deliveryRules));
  }, [deliveryRules]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.SETTINGS, JSON.stringify(companySettings));
  }, [companySettings]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.SLIDES, JSON.stringify(heroSlides));
  }, [heroSlides]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.RESOURCES, JSON.stringify(resources));
  }, [resources]);
  useEffect(() => {
    localStorage.setItem(LS_KEYS.CUSTOMERS, JSON.stringify(customers));
  }, [customers]);
  useEffect(() => {
    if (user) localStorage.setItem(LS_KEYS.USER, JSON.stringify(user));
    else localStorage.removeItem(LS_KEYS.USER);
  }, [user]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    const loadSupabaseData = async () => {
      setLoading(true);
      try {
        const { data: sessionData } = await supabase!.auth.getSession();
        if (sessionData.session?.user) {
          const { data: prof } = await supabase!
            .from('profiles')
            .select('*')
            .eq('id', sessionData.session.user.id)
            .single();
          if (prof) {
            setUser({
              id: prof.id,
              fullName: prof.full_name,
              phone: prof.phone,
              email: prof.email,
              role: prof.role,
              companyName: prof.company_name || undefined,
              createdAt: prof.created_at,
            });
          }
        }
      } catch {
        // Fallback silently
      } finally {
        setLoading(false);
      }
    };
    loadSupabaseData();
  }, []);

  const addToCart = useCallback(
    (productId: string, variantId: string | undefined, quantity: number) => {
      if (quantity <= 0) return;
      setCart((prev) => {
        const existing = prev.find(
          (item) => item.productId === productId && item.variantId === variantId
        );
        if (existing) {
          return prev.map((item) =>
            item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            productId,
            variantId,
            quantity,
          },
        ];
      });
    },
    []
  );

  const updateCartQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== cartItemId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  }, []);

  const updateCartVariant = useCallback((cartItemId: string, variantId: string) => {
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, variantId } : item))
    );
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const getCartDetails = useCallback(() => {
    const items = cart
      .map((cartItem) => {
        const product = products.find((p) => p.id === cartItem.productId);
        if (!product) return null;
        const variant = cartItem.variantId
          ? product.variants.find((v) => v.id === cartItem.variantId)
          : product.variants[0];
        const unitPrice = variant ? variant.price : product.basePrice;
        const unit = variant ? variant.measurementUnit : product.measurementUnit;
        const subtotal = unitPrice * cartItem.quantity;
        return { cartItem, product, variant, unitPrice, unit, subtotal };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = items.reduce((acc, i) => acc + i.subtotal, 0);
    const hasUnpricedItems = items.some((i) => i.unitPrice <= 0);
    const totalCount = items.length;
    return { items, subtotal, hasUnpricedItems, totalCount };
  }, [cart, products]);

  const signIn = async (email: string, password: string): Promise<{ error?: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      if (data.user) {
        const { data: prof } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();
        if (prof) {
          setUser({
            id: prof.id,
            fullName: prof.full_name,
            phone: prof.phone,
            email: prof.email,
            role: prof.role,
            companyName: prof.company_name || undefined,
            createdAt: prof.created_at,
          });
        }
      }
      return {};
    }

    const existing = customers.find((c) => c.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setUser(existing);
      return {};
    }
    if (email.toLowerCase() === 'admin@sakthimurugan.com') {
      demoAdminLogin();
      return {};
    }
    return { error: 'Account not found. Please register a new account first.' };
  };

  const signUp = async (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    companyName?: string;
  }): Promise<{ error?: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: { data: { full_name: data.fullName, phone: data.phone } },
      });
      if (error) return { error: error.message };
      if (authData.user) {
        setUser({
          id: authData.user.id,
          fullName: data.fullName,
          phone: data.phone,
          email: data.email,
          role: 'customer',
          companyName: data.companyName,
          createdAt: new Date().toISOString(),
        });
      }
      return {};
    }

    const newProfile: UserProfile = {
      id: `user-${Date.now()}`,
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      role: 'customer',
      companyName: data.companyName,
      createdAt: new Date().toISOString(),
    };
    setCustomers((prev) => [...prev, newProfile]);
    setUser(newProfile);
    return {};
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) await supabase.auth.signOut();
    setUser(null);
  };

  const demoAdminLogin = () => {
    setUser({
      id: 'admin-local',
      fullName: 'Sakthi Murugan Admin',
      phone: companySettings.phone,
      email: 'admin@sakthimurugan.com',
      role: 'admin',
      createdAt: new Date().toISOString(),
    });
  };

  const placeOrder = async (
    payload: CheckoutPayload
  ): Promise<{ order?: Order; error?: string }> => {
    const { items, subtotal } = getCartDetails();
    if (items.length === 0) return { error: 'Your cart is empty.' };

    const totalAmount = subtotal + payload.deliveryCharge;
    const now = new Date().toISOString();

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: generateOrderNumber(),
      userId: user?.id,
      customerName: payload.customerName,
      customerMobile: payload.customerMobile,
      customerEmail: payload.customerEmail,
      deliveryAddress: payload.deliveryAddress,
      city: payload.city,
      district: payload.district,
      state: payload.state,
      pincode: payload.pincode,
      deliveryInstructions: payload.deliveryInstructions,
      subtotal,
      deliveryCharge: payload.deliveryCharge,
      deliveryConfirmed: payload.deliveryConfirmed,
      totalAmount,
      paymentMethod: payload.paymentMethod,
      paymentStatus: payload.paymentMethod === 'razorpay' ? 'pending_verification' : 'unpaid',
      orderStatus: 'Pending',
      adminNotes: '',
      items: items.map((i) => ({
        id: `oi-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        productId: i.product.id,
        variantId: i.variant?.id,
        productName: i.product.name,
        variantName: i.variant?.name,
        measurementUnit: i.unit,
        unitPrice: i.unitPrice,
        quantity: i.cartItem.quantity,
        subtotal: i.subtotal,
      })),
      createdAt: now,
      updatedAt: now,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return { order: newOrder };
  };

  const submitQuoteRequest = async (
    data: Omit<QuoteRequest, 'id' | 'status' | 'createdAt' | 'userId'>
  ): Promise<{ error?: string }> => {
    const newQuote: QuoteRequest = {
      ...data,
      id: `qt-${Date.now()}`,
      userId: user?.id,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    setQuoteRequests((prev) => [newQuote, ...prev]);
    return {};
  };

  const upsertProduct = async (product: Product) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.map((p) => (p.id === product.id ? product : p)) : [product, ...prev];
    });
  };

  const deleteProduct = async (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateOrderStatus = async (
    orderId: string,
    status: OrderStatus,
    deliveryCharge?: number,
    deliveryConfirmed?: boolean,
    adminNotes?: string
  ) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const nextDelivery = deliveryCharge !== undefined ? deliveryCharge : ord.deliveryCharge;
        return {
          ...ord,
          orderStatus: status,
          deliveryCharge: nextDelivery,
          deliveryConfirmed:
            deliveryConfirmed !== undefined ? deliveryConfirmed : ord.deliveryConfirmed,
          totalAmount: ord.subtotal + nextDelivery,
          adminNotes: adminNotes !== undefined ? adminNotes : ord.adminNotes,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  };

  const updateDeliveryRule = async (rule: DeliveryRule) => {
    setDeliveryRules((prev) =>
      prev.some((r) => r.id === rule.id)
        ? prev.map((r) => (r.id === rule.id ? rule : r))
        : [...prev, rule]
    );
  };

  const updateCompanySettings = async (settings: CompanySettings) => {
    setCompanySettings(settings);
  };

  const updateQuoteStatus = async (id: string, status: QuoteRequest['status']) => {
    setQuoteRequests((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
  };

  const updateHeroSlide = async (slide: HeroSlide) => {
    setHeroSlides((prev) => prev.map((s) => (s.id === slide.id ? slide : s)));
  };

  const upsertProject = async (project: ProjectItem) => {
    setProjects((prev) =>
      prev.some((p) => p.id === project.id)
        ? prev.map((p) => (p.id === project.id ? project : p))
        : [project, ...prev]
    );
  };

  const deleteProject = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const upsertResource = async (article: ResourceArticle) => {
    setResources((prev) =>
      prev.some((r) => r.id === article.id)
        ? prev.map((r) => (r.id === article.id ? article : r))
        : [article, ...prev]
    );
  };

  const deleteResource = async (id: string) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        deliveryRules,
        companySettings,
        heroSlides,
        projects,
        resources,
        cart,
        orders,
        quoteRequests,
        customers,
        user,
        loading,
        supabaseLive: isSupabaseConfigured,
        addToCart,
        updateCartQuantity,
        updateCartVariant,
        removeFromCart,
        clearCart,
        getCartDetails,
        signIn,
        signUp,
        signOut,
        demoAdminLogin,
        placeOrder,
        submitQuoteRequest,
        upsertProduct,
        deleteProduct,
        updateOrderStatus,
        updateDeliveryRule,
        updateCompanySettings,
        updateQuoteStatus,
        updateHeroSlide,
        upsertProject,
        deleteProject,
        upsertResource,
        deleteResource,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
