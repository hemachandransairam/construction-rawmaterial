import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle, Boxes, ExternalLink, FileText } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { categories, companySettings } = useStore();
  const whatsappUrl = `https://wa.me/${companySettings.whatsapp.replace(/\D/g, '')}`;

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-brand-blue-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center">
                <Boxes className="w-6 h-6 text-brand-yellow" />
              </div>
              <div>
                <div className="font-display font-bold text-xl">{companySettings.name}</div>
                <div className="text-xs text-brand-yellow font-medium">
                  {companySettings.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {companySettings.fullName} — {companySettings.brandStatement}. Supplying quality
              construction materials for residential, commercial, and infrastructure projects.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 px-3 py-2 rounded-xl border border-white/10">
              <FileText className="w-4 h-4 text-brand-yellow shrink-0" />
              <span>GSTIN: {companySettings.gstNumber}</span>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={companySettings.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/15 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <MapPin className="w-4 h-4 text-brand-yellow" />
                Maps
              </a>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-display font-bold text-base text-white mb-4">
              Product Categories
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="hover:text-brand-yellow transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate & E-Commerce Links */}
          <div>
            <h4 className="font-display font-bold text-base text-white mb-4">
              Company &amp; Online Store
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/about" className="hover:text-brand-yellow transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/manufacturing" className="hover:text-brand-yellow transition">
                  Manufacturing &amp; Quality
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-brand-yellow transition">
                  Our Projects &amp; Applications
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-brand-yellow transition">
                  Resources &amp; Calculators
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-brand-yellow font-bold hover:underline transition">
                  Shop Online Now
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-brand-yellow transition">
                  My Orders &amp; Tracking
                </Link>
              </li>
              <li className="pt-2 border-t border-white/10">
                <Link to="/policy/privacy" className="hover:text-brand-yellow transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policy/terms" className="hover:text-brand-yellow transition">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/policy/returns" className="hover:text-brand-yellow transition">
                  Return &amp; Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-base text-white mb-4">
              Contact &amp; Location
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-yellow shrink-0 mt-1" />
                <div>
                  <p>{companySettings.address}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{companySettings.city}</p>
                  <a
                    href={companySettings.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-brand-sky hover:underline mt-1"
                  >
                    View on Google Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-yellow shrink-0" />
                <div>
                  <a href={`tel:${companySettings.phone}`} className="hover:text-white block">
                    {companySettings.phone}
                  </a>
                  {companySettings.secondaryPhone && (
                    <a
                      href={`tel:${companySettings.secondaryPhone}`}
                      className="hover:text-white block text-xs text-slate-400"
                    >
                      {companySettings.secondaryPhone}
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-yellow shrink-0" />
                <a href={`mailto:${companySettings.email}`} className="hover:text-white">
                  {companySettings.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {companySettings.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="hover:text-white transition">
              Admin Portal
            </Link>
            <span>&bull;</span>
            <span>{companySettings.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
