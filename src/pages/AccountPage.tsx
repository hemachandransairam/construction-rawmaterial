import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Package, ShieldCheck, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';

export const AccountPage: React.FC = () => {
  const { user, orders, signIn, signUp, signOut, demoAdminLogin, supabaseLive } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res =
      mode === 'login'
        ? await signIn(email, password)
        : await signUp({ fullName, email, phone, password, companyName });
    setSubmitting(false);
    if (res.error) setError(res.error);
  };

  if (!user) {
    return (
      <div className="bg-brand-surface min-h-[75vh] py-14 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-card space-y-6">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-sky-soft text-brand-blue flex items-center justify-center mx-auto mb-3">
              <User className="w-7 h-7" />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-brand-navy">
              {mode === 'login' ? 'Sign In to Your Account' : 'Create Customer Account'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Track orders, view delivery status, and manage project quotations.
            </p>
          </div>

          <div className="flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
                mode === 'login' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
                mode === 'register' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-600'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Company / Builder Name (Optional)
                  </label>
                  <input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Email *</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Password *</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-sm transition"
            >
              {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {!supabaseLive && (
            <div className="pt-4 border-t border-slate-200 text-center space-y-2">
              <p className="text-[11px] text-slate-500">
                Running in local mode (Supabase env not configured yet).
              </p>
              <button
                type="button"
                onClick={demoAdminLogin}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:underline"
              >
                <ShieldCheck className="w-4 h-4" />
                Sign in as Owner / Admin (Local Preview)
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const myOrders = user.role === 'admin' ? orders : orders.filter((o) => !o.userId || o.userId === user.id);

  return (
    <div className="bg-brand-surface min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-extrabold text-2xl text-brand-navy">
                {user.fullName}
              </h1>
              {user.role === 'admin' && (
                <span className="px-2.5 py-0.5 rounded-full bg-brand-yellow text-brand-navy text-xs font-bold">
                  Admin
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600">
              {user.email} &bull; {user.phone}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {user.role === 'admin' && (
              <Link
                to="/admin"
                className="px-4 py-2.5 rounded-xl bg-brand-blue text-white font-bold text-sm flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                Open Admin Dashboard
              </Link>
            )}
            <button
              onClick={signOut}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>

        {/* Orders */}
        <div className="space-y-4">
          <h2 className="font-display font-bold text-xl text-brand-navy flex items-center gap-2">
            <Package className="w-5 h-5 text-brand-blue" />
            Order History ({myOrders.length})
          </h2>

          {myOrders.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
              <p className="text-slate-600 text-sm">You haven&apos;t placed any orders yet.</p>
              <Link
                to="/products"
                className="mt-4 inline-block px-5 py-2.5 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm"
              >
                Browse Materials
              </Link>
            </div>
          ) : (
            myOrders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <div className="font-display font-bold text-lg text-brand-navy">
                      {ord.orderNumber}
                    </div>
                    <div className="text-xs text-slate-500">
                      Placed on {new Date(ord.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-sky-soft text-brand-blue">
                      {ord.orderStatus}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 capitalize">
                      Payment: {ord.paymentStatus.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  {ord.items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-slate-700">
                        {item.productName} ({item.variantName}) &times; {item.quantity}{' '}
                        {item.measurementUnit}
                      </span>
                      <span className="font-bold text-brand-navy">
                        {item.unitPrice > 0 ? formatCurrency(item.subtotal) : 'Quote'}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-between items-center text-sm gap-2">
                  <div className="text-xs text-slate-500">
                    Deliver to: {ord.deliveryAddress}, {ord.city} - {ord.pincode}
                  </div>
                  <div className="font-display font-bold text-lg text-brand-blue">
                    Total: {ord.totalAmount > 0 ? formatCurrency(ord.totalAmount) : 'Pending Quote'}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
