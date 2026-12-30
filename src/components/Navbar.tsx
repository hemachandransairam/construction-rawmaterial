import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Menu,
  X,
  ShoppingCart,
  User,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { getCartDetails, companySettings, user } = useStore();
  const { totalCount } = getCartDetails();

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'About Us', to: '/about' },
    { label: 'Manufacturing', to: '/manufacturing' },
    { label: 'Projects', to: '/projects' },
    { label: 'Resources', to: '/resources' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/images/logo.png"
              alt={`${companySettings.name} Logo`}
              className="w-11 h-11 object-contain rounded-lg bg-white shrink-0 transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <div className="font-display font-extrabold text-xl text-brand-navy tracking-tight uppercase">
                {companySettings.name}
              </div>
              <div className="text-[10px] font-bold tracking-wider uppercase text-brand-blue hidden sm:block">
                Cement, Concrete &amp; Paver Blocks
              </div>
            </div>
          </Link>

          {/* Clean Uppercase Centered Navigation */}
          <nav className="hidden xl:flex items-center gap-7 text-xs font-bold tracking-wider uppercase text-slate-600">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-2 border-b-2 transition whitespace-nowrap ${
                    isActive
                      ? 'border-brand-blue text-brand-blue'
                      : 'border-transparent hover:text-brand-blue'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/account"
              title={user ? user.fullName : 'My Account'}
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-brand-blue transition"
            >
              <User className="w-5 h-5" />
            </Link>

            {user?.role === 'admin' && (
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-lg text-brand-blue bg-brand-sky-soft/60 hover:bg-brand-sky-soft transition"
              >
                <ShieldCheck className="w-5 h-5" />
              </Link>
            )}

            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition"
            >
              <ShoppingCart className="w-5 h-5 text-brand-blue" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-yellow text-brand-navy text-[11px] font-bold flex items-center justify-center shadow">
                  {totalCount}
                </span>
              )}
            </Link>

            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs uppercase tracking-wider shadow-sm transition"
            >
              Shop Now
              <ArrowRight className="w-4 h-4 text-brand-yellow" />
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-lg text-brand-navy hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1.5 shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide text-brand-navy hover:bg-slate-50"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/account"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide text-brand-navy hover:bg-slate-50"
          >
            My Account
          </Link>
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide text-brand-blue bg-brand-sky-soft/60"
            >
              Admin Dashboard
            </Link>
          )}
          <div className="pt-3 flex gap-2">
            <Link
              to="/products"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-3 rounded-lg border border-brand-blue text-brand-blue font-bold text-xs uppercase"
            >
              Explore Products
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-3 rounded-lg bg-brand-blue text-white font-bold text-xs uppercase"
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
