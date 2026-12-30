import React, { useState } from 'react';
import {
  BarChart3,
  Package,
  ShoppingBag,
  Users,
  Settings,
  Plus,
  Edit3,
  Trash2,
  ShieldAlert,
  Save,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus, Product } from '../types';
import { formatCurrency } from '../utils/format';

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Processing',
  'Dispatched',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export const AdminDashboardPage: React.FC = () => {
  const {
    user,
    demoAdminLogin,
    supabaseLive,
    products,
    categories,
    orders,
    customers,
    quoteRequests,
    deliveryRules,
    companySettings,
    heroSlides,
    projects,
    upsertProduct,
    deleteProduct,
    updateOrderStatus,
    updateDeliveryRule,
    updateCompanySettings,
    updateQuoteStatus,
    updateHeroSlide,
    upsertProject,
    deleteProject,
  } = useStore();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'products' | 'orders' | 'customers' | 'content' | 'settings'
  >('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [settingsForm, setSettingsForm] = useState(companySettings);
  const [savedMsg, setSavedMsg] = useState('');

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-[70vh] bg-brand-surface flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center border border-slate-200 shadow-card space-y-4">
          <ShieldAlert className="w-12 h-12 text-amber-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-brand-navy">
            Admin Access Required
          </h1>
          <p className="text-sm text-slate-600">
            Only authorized Sakthi Murugan administrators can manage products, pricing, orders, and
            site settings.
          </p>
          {!supabaseLive && (
            <button
              onClick={demoAdminLogin}
              className="w-full py-3 rounded-xl bg-brand-blue text-white font-bold text-sm"
            >
              Enter Admin Dashboard (Local Mode)
            </button>
          )}
        </div>
      </div>
    );
  }

  const totalSales = orders
    .filter((o) => o.orderStatus !== 'Cancelled')
    .reduce((acc, o) => acc + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o.orderStatus === 'Pending').length;
  const completedOrders = orders.filter((o) => o.orderStatus === 'Delivered').length;

  const startNewProduct = () => {
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      categoryId: categories[0]?.id || 'cat-cement',
      categorySlug: categories[0]?.slug || 'cement',
      name: 'New Construction Material',
      slug: `material-${Date.now()}`,
      shortDescription: 'Enter short description...',
      description: 'Enter detailed product specifications and usage...',
      specifications: { Grade: 'Standard' },
      dimensions: 'Standard',
      measurementUnit: 'unit',
      basePrice: 0,
      stockQuantity: 100,
      minOrderQty: 1,
      isAvailable: true,
      isFeatured: false,
      images: [
        {
          id: `img-${Date.now()}`,
          productId: '',
          imageUrl: '/images/solid-blocks.jpg',
          altText: 'Product image',
          sortOrder: 1,
        },
      ],
      variants: [
        {
          id: `var-${Date.now()}`,
          productId: '',
          name: 'Standard Variant',
          dimensions: 'Standard',
          measurementUnit: 'unit',
          price: 0,
          stockQuantity: 100,
          isAvailable: true,
        },
      ],
    };
    setEditingProduct(newProd);
  };

  const saveProduct = async () => {
    if (!editingProduct) return;
    await upsertProduct(editingProduct);
    setEditingProduct(null);
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateCompanySettings(settingsForm);
    setSavedMsg('Company settings saved!');
    setTimeout(() => setSavedMsg(''), 2500);
  };

  return (
    <div className="bg-brand-surface min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-sky-soft px-3 py-1 rounded-full">
              Owner Control Center
            </span>
            <h1 className="font-display font-extrabold text-3xl text-brand-navy mt-2">
              Sakthi Murugan Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'products', label: 'Products & Pricing', icon: Package },
              { id: 'orders', label: 'Orders', icon: ShoppingBag },
              { id: 'customers', label: 'Customers & Enquiries', icon: Users },
              { id: 'content', label: 'Banners & Projects', icon: Edit3 },
              { id: 'settings', label: 'Settings & Delivery', icon: Settings },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition ${
                  activeTab === t.id
                    ? 'bg-brand-blue text-white shadow'
                    : 'bg-white text-brand-navy border border-slate-200 hover:border-brand-blue'
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-xs font-bold text-slate-500 uppercase">Total Orders</div>
                <div className="text-3xl font-display font-extrabold text-brand-navy mt-2">
                  {orders.length}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-xs font-bold text-slate-500 uppercase">Total Sales</div>
                <div className="text-3xl font-display font-extrabold text-brand-blue mt-2">
                  {totalSales > 0 ? formatCurrency(totalSales) : '₹0'}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-xs font-bold text-slate-500 uppercase">Pending Orders</div>
                <div className="text-3xl font-display font-extrabold text-amber-600 mt-2">
                  {pendingOrders}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-xs font-bold text-slate-500 uppercase">Completed Orders</div>
                <div className="text-3xl font-display font-extrabold text-emerald-600 mt-2">
                  {completedOrders}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Order Status Bar Chart */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h2 className="font-display font-bold text-lg text-brand-navy mb-4">
                  Order Pipeline Breakdown
                </h2>
                <div className="space-y-3">
                  {ORDER_STATUSES.map((status) => {
                    const count = orders.filter((o) => o.orderStatus === status).length;
                    const pct = orders.length > 0 ? (count / orders.length) * 100 : 0;
                    return (
                      <div key={status} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-slate-700">
                          <span>{status}</span>
                          <span>{count}</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-brand-blue rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Product Availability */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h2 className="font-display font-bold text-lg text-brand-navy mb-4">
                  Product Availability &amp; Pricing Status
                </h2>
                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {products.map((p) => (
                    <div key={p.id} className="py-2.5 flex items-center justify-between text-sm">
                      <div>
                        <div className="font-bold text-brand-navy">{p.name}</div>
                        <div className="text-xs text-slate-500">
                          Stock: {p.stockQuantity} {p.measurementUnit}s
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          p.isAvailable
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {p.isAvailable ? 'Active' : 'Disabled'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS & PRICING TAB */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-600">
                Configure live prices, variants, stock, and images. Changes update the storefront
                immediately.
              </p>
              <button
                onClick={startNewProduct}
                className="px-4 py-2.5 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Product
              </button>
            </div>

            {editingProduct && (
              <div className="bg-white rounded-2xl p-6 border-2 border-brand-blue shadow-card space-y-5">
                <h3 className="font-display font-bold text-xl text-brand-navy">
                  Edit Product: {editingProduct.name}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Product Name</label>
                    <input
                      value={editingProduct.name}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, name: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Measurement Unit
                    </label>
                    <input
                      value={editingProduct.measurementUnit}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, measurementUnit: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Base Price (INR)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editingProduct.basePrice}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          basePrice: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Stock Quantity
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editingProduct.stockQuantity}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          stockQuantity: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Primary Image URL
                    </label>
                    <input
                      value={editingProduct.images[0]?.imageUrl || ''}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          images: [
                            {
                              ...(editingProduct.images[0] || {
                                id: `img-${Date.now()}`,
                                productId: editingProduct.id,
                                altText: editingProduct.name,
                                sortOrder: 1,
                              }),
                              imageUrl: e.target.value,
                            },
                          ],
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-4 pt-5">
                    <label className="flex items-center gap-2 text-sm font-bold">
                      <input
                        type="checkbox"
                        checked={editingProduct.isAvailable}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            isAvailable: e.target.checked,
                          })
                        }
                      />
                      Available
                    </label>
                    <label className="flex items-center gap-2 text-sm font-bold">
                      <input
                        type="checkbox"
                        checked={editingProduct.isFeatured}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            isFeatured: e.target.checked,
                          })
                        }
                      />
                      Featured
                    </label>
                  </div>
                </div>

                {/* Variant Pricing */}
                <div>
                  <h4 className="font-bold text-sm text-brand-navy mb-2">
                    Variant Pricing &amp; Stock
                  </h4>
                  <div className="space-y-2">
                    {editingProduct.variants.map((v, idx) => (
                      <div
                        key={v.id}
                        className="grid grid-cols-1 sm:grid-cols-5 gap-2 bg-slate-50 p-3 rounded-xl"
                      >
                        <input
                          value={v.name}
                          onChange={(e) => {
                            const next = [...editingProduct.variants];
                            next[idx] = { ...v, name: e.target.value };
                            setEditingProduct({ ...editingProduct, variants: next });
                          }}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold"
                        />
                        <input
                          value={v.measurementUnit}
                          onChange={(e) => {
                            const next = [...editingProduct.variants];
                            next[idx] = { ...v, measurementUnit: e.target.value };
                            setEditingProduct({ ...editingProduct, variants: next });
                          }}
                          placeholder="Unit"
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                        />
                        <input
                          type="number"
                          min={0}
                          value={v.price}
                          onChange={(e) => {
                            const next = [...editingProduct.variants];
                            next[idx] = { ...v, price: Number(e.target.value) };
                            setEditingProduct({ ...editingProduct, variants: next });
                          }}
                          placeholder="Price (INR)"
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                        />
                        <input
                          type="number"
                          min={0}
                          value={v.stockQuantity}
                          onChange={(e) => {
                            const next = [...editingProduct.variants];
                            next[idx] = { ...v, stockQuantity: Number(e.target.value) };
                            setEditingProduct({ ...editingProduct, variants: next });
                          }}
                          placeholder="Stock"
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                        />
                        <input
                          value={v.imageUrl || ''}
                          onChange={(e) => {
                            const next = [...editingProduct.variants];
                            next[idx] = { ...v, imageUrl: e.target.value };
                            setEditingProduct({ ...editingProduct, variants: next });
                          }}
                          placeholder="Size Image URL"
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={saveProduct}
                    className="px-5 py-2.5 rounded-xl bg-brand-blue text-white font-bold text-sm flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                  <button
                    onClick={() => setEditingProduct(null)}
                    className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3.5">Product</th>
                    <th className="px-5 py-3.5">Unit</th>
                    <th className="px-5 py-3.5">Price</th>
                    <th className="px-5 py-3.5">Stock</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => {
                    const displayPrice = p.variants[0]?.price ?? p.basePrice;
                    return (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 font-bold text-brand-navy">{p.name}</td>
                        <td className="px-5 py-3.5 text-slate-600">{p.measurementUnit}</td>
                        <td className="px-5 py-3.5 font-semibold text-brand-blue">
                          {displayPrice > 0 ? formatCurrency(displayPrice) : 'Not Set (₹0)'}
                        </td>
                        <td className="px-5 py-3.5">{p.stockQuantity}</td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              p.isAvailable
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {p.isAvailable ? 'Available' : 'Hidden'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right space-x-2">
                          <button
                            onClick={() => setEditingProduct(p)}
                            className="p-2 rounded-lg text-brand-blue hover:bg-brand-sky-soft"
                            title="Edit Product"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 text-slate-600">
                No orders received yet.
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap justify-between items-start gap-4">
                    <div>
                      <div className="font-display font-bold text-lg text-brand-navy">
                        {ord.orderNumber} &bull; {ord.customerName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {ord.customerMobile} &bull; {ord.deliveryAddress}, {ord.city}, {ord.district}{' '}
                        - {ord.pincode}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <select
                        value={ord.orderStatus}
                        onChange={(e) =>
                          updateOrderStatus(ord.id, e.target.value as OrderStatus)
                        }
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-brand-navy"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-bold capitalize">
                        Payment: {ord.paymentStatus.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1">
                    {ord.items.map((item) => (
                      <div key={item.id} className="flex justify-between">
                        <span>
                          {item.productName} ({item.variantName}) &times; {item.quantity}{' '}
                          {item.measurementUnit}
                        </span>
                        <span className="font-bold">
                          {item.unitPrice > 0 ? formatCurrency(item.subtotal) : 'Quote'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* CUSTOMERS & QUOTES TAB */}
        {activeTab === 'customers' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-lg text-brand-navy">
                Registered Customers ({customers.length})
              </h2>
              {customers.length === 0 ? (
                <p className="text-sm text-slate-500">No registered customers yet.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {customers.map((c) => (
                    <div key={c.id} className="py-3 text-sm">
                      <div className="font-bold text-brand-navy">{c.fullName}</div>
                      <div className="text-xs text-slate-500">
                        {c.email} &bull; {c.phone}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-lg text-brand-navy">
                Bulk Quote Requests ({quoteRequests.length})
              </h2>
              {quoteRequests.length === 0 ? (
                <p className="text-sm text-slate-500">No quote requests submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {quoteRequests.map((q) => (
                    <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-brand-navy">{q.name} ({q.phone})</span>
                        <select
                          value={q.status}
                          onChange={(e) =>
                            updateQuoteStatus(q.id, e.target.value as typeof q.status)
                          }
                          className="text-xs font-bold rounded-lg border border-slate-200 px-2 py-1"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="quoted">Quoted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                      <p className="text-xs text-slate-600">{q.itemsSummary}</p>
                      <p className="text-xs text-slate-500">{q.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* CONTENT, BANNERS & PROJECTS TAB */}
        {activeTab === 'content' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-xl text-brand-navy">
                Homepage Hero Banners
              </h2>
              <div className="space-y-4">
                {heroSlides.map((slide, idx) => (
                  <div key={slide.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Slide {idx + 1} Headline</label>
                      <input
                        value={slide.headline}
                        onChange={(e) => updateHeroSlide({ ...slide, headline: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Image URL</label>
                      <input
                        value={slide.imageUrl}
                        onChange={(e) => updateHeroSlide({ ...slide, imageUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-600 mb-1">Description</label>
                      <input
                        value={slide.description}
                        onChange={(e) => updateHeroSlide({ ...slide, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-brand-navy">
                  Project Gallery Items ({projects.length})
                </h2>
                <button
                  onClick={() =>
                    upsertProject({
                      id: `proj-${Date.now()}`,
                      title: 'New Project Showcase',
                      category: 'Residential Construction',
                      description: 'Enter confirmed project details...',
                      imageUrl: '/images/hero-construction.jpg',
                      location: 'Site Location',
                      isConfirmedProject: true,
                    })
                  }
                  className="px-4 py-2 rounded-xl bg-brand-yellow text-brand-navy font-bold text-xs flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Project
                </button>
              </div>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                    <input
                      value={proj.title}
                      onChange={(e) => upsertProject({ ...proj, title: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-slate-200 text-sm font-bold"
                    />
                    <input
                      value={proj.imageUrl}
                      onChange={(e) => upsertProject({ ...proj, imageUrl: e.target.value })}
                      placeholder="Image URL"
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-600">{proj.category}</span>
                      <button
                        onClick={() => deleteProject(proj.id)}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS & DELIVERY TAB */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={saveSettings}
              className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-brand-navy">
                  Company Profile &amp; Contact Settings
                </h2>
                {savedMsg && (
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <Check className="w-4 h-4" /> {savedMsg}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Phone</label>
                  <input
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    value={settingsForm.whatsapp}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, whatsapp: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Email</label>
                  <input
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Google Maps URL
                  </label>
                  <input
                    value={settingsForm.mapsUrl}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, mapsUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    GSTIN / Tax Registration Info
                  </label>
                  <input
                    value={settingsForm.gstNumber}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, gstNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Yard / Plant Address
                  </label>
                  <input
                    value={settingsForm.address}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, address: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    About Company Story
                  </label>
                  <textarea
                    rows={3}
                    value={settingsForm.aboutStory}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, aboutStory: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-brand-navy">
                    <input
                      type="checkbox"
                      checked={settingsForm.razorpayEnabled}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          razorpayEnabled: e.target.checked,
                        })
                      }
                    />
                    Enable Razorpay Online Payment Option at Checkout
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm"
              >
                Save Company Settings
              </button>
            </form>

            <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-xl text-brand-navy">
                Delivery Charge Rules
              </h2>
              {deliveryRules.map((rule) => (
                <div key={rule.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="font-bold text-sm text-brand-navy">{rule.name}</div>
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-slate-600">Base Charge (INR):</label>
                    <input
                      type="number"
                      min={0}
                      value={rule.baseCharge}
                      onChange={(e) =>
                        updateDeliveryRule({ ...rule, baseCharge: Number(e.target.value) })
                      }
                      className="w-28 px-2.5 py-1 rounded-lg border border-slate-200 text-sm font-bold"
                    />
                  </div>
                  <p className="text-xs text-slate-500">{rule.notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
