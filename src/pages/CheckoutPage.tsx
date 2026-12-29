import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, FileText, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order, PaymentMethod } from '../types';
import { formatCurrency } from '../utils/format';

export const CheckoutPage: React.FC = () => {
  const { getCartDetails, user, deliveryRules, companySettings, placeOrder } = useStore();
  const { items, subtotal, hasUnpricedItems } = getCartDetails();

  const [customerName, setCustomerName] = useState(user?.fullName || '');
  const [customerMobile, setCustomerMobile] = useState(user?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [stateName, setStateName] = useState('Tamil Nadu');
  const [pincode, setPincode] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('manual_confirmation');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const activeRule = deliveryRules.find((r) => r.isActive);
  const deliveryCharge = activeRule?.baseCharge || 0;
  const deliveryConfirmed = !activeRule?.requiresConfirmation;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!customerName.trim() || !customerMobile.trim() || !deliveryAddress.trim() || !pincode.trim()) {
      setError('Please fill in all required delivery and contact fields.');
      return;
    }

    setSubmitting(true);
    const res = await placeOrder({
      customerName,
      customerMobile,
      customerEmail,
      deliveryAddress,
      city,
      district,
      state: stateName,
      pincode,
      deliveryInstructions,
      paymentMethod,
      deliveryCharge,
      deliveryConfirmed,
    });
    setSubmitting(false);

    if (res.error) {
      setError(res.error);
      return;
    }
    if (res.order) {
      setConfirmedOrder(res.order);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="min-h-[70vh] bg-brand-surface py-14 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="font-display font-extrabold text-3xl text-brand-navy">
            Order Submitted Successfully
          </h1>
          <p className="text-slate-600">
            Order Reference: <span className="font-bold text-brand-blue">{confirmedOrder.orderNumber}</span>
          </p>

          <div className="bg-slate-50 rounded-2xl p-5 text-left text-sm space-y-2 border border-slate-200">
            <div className="flex justify-between">
              <span className="text-slate-500">Order Status</span>
              <span className="font-bold text-brand-navy">{confirmedOrder.orderStatus}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Payment Status</span>
              <span className="font-bold text-amber-700 capitalize">
                {confirmedOrder.paymentStatus.replace('_', ' ')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Delivery Location</span>
              <span className="font-medium text-brand-navy">
                {confirmedOrder.city}, {confirmedOrder.district} - {confirmedOrder.pincode}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            {confirmedOrder.paymentMethod === 'razorpay'
              ? 'Your order is awaiting verified Razorpay payment confirmation. Never marked paid without gateway verification.'
              : 'Our team will review your delivery location, confirm transport charges if applicable, and coordinate dispatch.'}
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <Link
              to="/account"
              className="px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm"
            >
              Track Order in My Account
            </Link>
            <Link
              to="/products"
              className="px-6 py-3 rounded-xl border border-slate-300 text-brand-navy font-bold text-sm"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <h1 className="font-display font-bold text-2xl text-brand-navy">No items to checkout</h1>
        <Link to="/products" className="mt-4 px-6 py-3 rounded-xl bg-brand-yellow font-bold text-sm">
          Shop Construction Materials
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-surface min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display font-extrabold text-3xl text-brand-navy mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {/* Customer & Delivery Details */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-xl text-brand-navy">
                Customer &amp; Site Delivery Details
              </h2>

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={customerMobile}
                    onChange={(e) => setCustomerMobile(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Site / Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Plot / Door No, Street, Landmark"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">City / Town *</label>
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">District *</label>
                  <input
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">State *</label>
                  <input
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Pincode *</label>
                  <input
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Delivery Instructions (Unloading access, vehicle size, preferred time)
                  </label>
                  <input
                    value={deliveryInstructions}
                    onChange={(e) => setDeliveryInstructions(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Payment Option */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-xl text-brand-navy">
                Order Confirmation &amp; Payment Method
              </h2>

              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:border-brand-blue">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'manual_confirmation'}
                    onChange={() => setPaymentMethod('manual_confirmation')}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-bold text-sm text-brand-navy flex items-center gap-2">
                      <FileText className="w-4 h-4 text-brand-blue" />
                      Submit Order for Manual Confirmation / Quotation
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Recommended for bulk orders or when delivery charges require distance-based
                      confirmation.
                    </p>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer ${
                    companySettings.razorpayEnabled && !hasUnpricedItems
                      ? 'border-slate-200 hover:border-brand-blue'
                      : 'border-slate-200 bg-slate-50 opacity-75'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    disabled={!companySettings.razorpayEnabled || hasUnpricedItems}
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-bold text-sm text-brand-navy flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-brand-blue" />
                      Online Payment (Razorpay)
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {companySettings.razorpayEnabled
                        ? 'Pay securely via UPI, Cards, or Netbanking with server-side signature verification.'
                        : 'Available once Razorpay merchant credentials are enabled in Admin Settings & Edge Functions.'}
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Review */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card sticky top-24 space-y-5">
              <h2 className="font-display font-bold text-xl text-brand-navy">Review Order</h2>

              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {items.map(({ cartItem, product, variant, unitPrice, unit, subtotal: itemSub }) => (
                  <div key={cartItem.id} className="py-3 flex justify-between text-sm gap-3">
                    <div>
                      <div className="font-bold text-brand-navy">{product.name}</div>
                      <div className="text-xs text-slate-500">
                        {variant?.name} &bull; {cartItem.quantity} {unit}
                      </div>
                    </div>
                    <div className="font-bold text-brand-navy shrink-0">
                      {unitPrice > 0 ? formatCurrency(itemSub) : 'Quote'}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-brand-navy">
                    {subtotal > 0 ? formatCurrency(subtotal) : 'Pending Quote'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Charge</span>
                  <span className="font-semibold text-brand-blue">
                    {deliveryCharge > 0 ? formatCurrency(deliveryCharge) : 'To be confirmed'}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-display font-extrabold text-brand-navy pt-2 border-t border-slate-100">
                  <span>Total</span>
                  <span>
                    {subtotal > 0 ? formatCurrency(subtotal + deliveryCharge) : 'Quote Confirmation'}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Truck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  For heavy construction materials, delivery charges may require confirmation based on
                  the delivery location and quantity.
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-base shadow-yellow transition disabled:opacity-60"
              >
                {submitting ? 'Submitting Order...' : 'Place Order'}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Orders are never marked paid without verified payment confirmation.
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
