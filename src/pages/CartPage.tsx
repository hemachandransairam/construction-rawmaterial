import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';

export const CartPage: React.FC = () => {
  const {
    getCartDetails,
    updateCartQuantity,
    updateCartVariant,
    removeFromCart,
    deliveryRules,
  } = useStore();

  const { items, subtotal, hasUnpricedItems } = getCartDetails();
  const activeDeliveryRule = deliveryRules.find((r) => r.isActive);
  const estimatedDelivery = activeDeliveryRule?.baseCharge || 0;
  const finalTotal = subtotal + estimatedDelivery;

  if (items.length === 0) {
    return (
      <div className="min-h-[65vh] bg-brand-surface flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center border border-slate-200 shadow-card">
          <div className="w-16 h-16 rounded-2xl bg-brand-sky-soft text-brand-blue flex items-center justify-center mx-auto mb-5">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="font-display font-bold text-2xl text-brand-navy">Your Cart is Empty</h1>
          <p className="text-sm text-slate-600 mt-2">
            Add cement, concrete blocks, AAC blocks, sand, aggregates, or steel to start your order.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm shadow-yellow"
          >
            Browse Construction Materials <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-surface min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display font-extrabold text-3xl text-brand-navy mb-8">
          Shopping Cart ({items.length} {items.length === 1 ? 'Item' : 'Items'})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map(({ cartItem, product, variant, unitPrice, unit, subtotal: itemSub }) => (
              <div
                key={cartItem.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <img
                  src={product.images[0]?.imageUrl || '/images/solid-blocks.jpg'}
                  alt={product.name}
                  className="w-24 h-20 rounded-xl object-cover bg-slate-50 border border-slate-200 shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-2">
                  <Link
                    to={`/products/${product.slug}`}
                    className="font-display font-bold text-lg text-brand-navy hover:text-brand-blue"
                  >
                    {product.name}
                  </Link>

                  {product.variants.length > 1 && (
                    <div>
                      <select
                        value={variant?.id || ''}
                        onChange={(e) => updateCartVariant(cartItem.id, e.target.value)}
                        className="text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-navy"
                      >
                        {product.variants.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="text-xs text-slate-500">
                    Unit Price:{' '}
                    <span className="font-semibold text-brand-navy">
                      {unitPrice > 0 ? `${formatCurrency(unitPrice)} / ${unit}` : 'Price on Request'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateCartQuantity(cartItem.id, cartItem.quantity - 1)}
                      className="w-8 h-8 rounded-lg border border-slate-200 font-bold text-brand-navy hover:bg-slate-50"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={cartItem.quantity}
                      onChange={(e) =>
                        updateCartQuantity(cartItem.id, Math.max(1, Number(e.target.value)))
                      }
                      className="w-16 h-8 rounded-lg border border-slate-200 text-center text-sm font-bold text-brand-navy"
                    />
                    <button
                      onClick={() => updateCartQuantity(cartItem.id, cartItem.quantity + 1)}
                      className="w-8 h-8 rounded-lg border border-slate-200 font-bold text-brand-navy hover:bg-slate-50"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[100px]">
                    <div className="font-display font-bold text-brand-navy">
                      {unitPrice > 0 ? formatCurrency(itemSub) : 'Quote'}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {cartItem.quantity} {unit}
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(cartItem.id)}
                    aria-label="Remove item"
                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card sticky top-24 space-y-5">
              <h2 className="font-display font-bold text-xl text-brand-navy">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Materials Subtotal</span>
                  <span className="font-bold text-brand-navy">
                    {hasUnpricedItems && subtotal === 0
                      ? 'Pending Quote'
                      : formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-brand-blue">
                    {estimatedDelivery > 0 ? formatCurrency(estimatedDelivery) : 'To be confirmed'}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-brand-sky-soft/60 border border-brand-sky/30 text-xs text-brand-navy flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span>
                  {activeDeliveryRule?.notes ||
                    'Delivery charges for heavy construction materials may require confirmation based on location and quantity.'}
                </span>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-between items-baseline">
                <span className="font-bold text-brand-navy">Estimated Total</span>
                <span className="font-display font-extrabold text-2xl text-brand-blue">
                  {hasUnpricedItems && subtotal === 0
                    ? 'Quote Confirmation'
                    : formatCurrency(finalTotal)}
                </span>
              </div>

              <Link
                to="/checkout"
                className="w-full py-4 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-base shadow-yellow flex items-center justify-center gap-2 transition"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
