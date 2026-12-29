import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Compass, Target, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { companySettings } = useStore();

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
            Company Profile
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
            About {companySettings.name}
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-lg">
            {companySettings.fullName} &mdash; {companySettings.brandStatement}
          </p>
        </div>
      </section>

      {/* Story & Photos */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display font-extrabold text-3xl text-brand-navy">
              Building Trust Through Quality Materials.
            </h2>
            <p className="text-slate-600 leading-relaxed">{companySettings.aboutStory}</p>
            <div className="space-y-3 pt-2">
              {companySettings.aboutValues.map((val) => (
                <div key={val} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-brand-navy">{val}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm inline-flex items-center gap-2"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm"
              >
                Shop Online
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="/images/hero-construction.jpg"
              alt="Sakthi Murugan Supply"
              className="col-span-2 rounded-2xl border border-slate-200 shadow-card h-64 w-full object-cover"
            />
            <img
              src="/images/solid-blocks.jpg"
              alt="Solid Blocks"
              className="rounded-2xl border border-slate-200 h-44 w-full object-cover bg-slate-50"
            />
            <img
              src="/images/aac-blocks.jpg"
              alt="AAC Blocks"
              className="rounded-2xl border border-slate-200 h-44 w-full object-cover bg-slate-50"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-brand-surface border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-sky-soft text-brand-blue flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl text-brand-navy">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed text-sm">{companySettings.vision}</p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-yellow/25 text-brand-navy flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl text-brand-navy">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed text-sm">{companySettings.mission}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
