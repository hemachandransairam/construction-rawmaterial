import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, ShieldCheck, PackageCheck, Truck, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ManufacturingPage: React.FC = () => {
  const { companySettings } = useStore();

  const stages = [
    {
      icon: Factory,
      title: 'Concrete Block & Precast Production',
      desc: 'Consistent molding and curing practices for solid concrete blocks, compound wall slabs, and RCC rings.',
      img: '/images/solid-blocks.jpg',
    },
    {
      icon: PackageCheck,
      title: 'Cement & Material Handling',
      desc: 'Dry, raised-pallet storage to protect cement bags and keep stock fresh prior to site dispatch.',
      img: '/images/cement.jpg',
    },
    {
      icon: ShieldCheck,
      title: 'Aggregate & Sand Grading',
      desc: 'Cleanly graded grey granite jelly (12mm, 20mm, 40mm), washed M-Sand, and fine B-Sand for concrete and plastering.',
      img: '/images/jelly.jpg',
    },
    {
      icon: Truck,
      title: 'Storage & Coordinated Distribution',
      desc: 'Organized yard staging for smooth loading and scheduled delivery to residential and commercial sites.',
      img: '/images/compound-slabs.jpg',
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
            Manufacturing &amp; Quality
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
            Quality Materials. Stronger Foundations.
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-base sm:text-lg">
            {companySettings.manufacturingSummary}
          </p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stages.map((stage) => (
            <div
              key={stage.title}
              className="rounded-3xl border border-slate-200 overflow-hidden bg-white shadow-card flex flex-col"
            >
              <img src={stage.img} alt={stage.title} className="w-full h-56 object-cover bg-slate-50" />
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2.5 text-brand-blue">
                  <stage.icon className="w-5 h-5" />
                  <h2 className="font-display font-bold text-xl text-brand-navy">{stage.title}</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-brand-surface border border-slate-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-2xl text-brand-navy">
              Need Material Specifications or Bulk Supply?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Explore our product catalogue or visit the online shop to place an order.
            </p>
          </div>
          <div className="flex gap-3">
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
      </section>
    </div>
  );
};
