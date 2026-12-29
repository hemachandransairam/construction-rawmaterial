import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProjectCategory } from '../types';

const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Residential Construction',
  'Commercial Construction',
  'Compound Wall Construction',
  'Infrastructure',
  'Concrete Applications',
];

export const ProjectsPage: React.FC = () => {
  const { projects } = useStore();
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="bg-brand-surface min-h-screen">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
            Project Gallery &amp; Applications
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
            Our Projects &amp; Applications
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl">
            Explore how Sakthi Murugan materials support residential, commercial, compound wall,
            and infrastructure builds. Administrators can add confirmed project photos in the Admin
            Dashboard.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                filter === cat
                  ? 'bg-brand-blue text-white shadow'
                  : 'bg-white text-brand-navy border border-slate-200 hover:border-brand-blue'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={proj.imageUrl}
                  alt={proj.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                      {proj.category}
                    </span>
                    {proj.location && (
                      <span className="text-[11px] text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {proj.location}
                      </span>
                    )}
                  </div>
                  <h2 className="font-display font-bold text-xl text-brand-navy mt-1.5">
                    {proj.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{proj.description}</p>
                </div>
                <Link
                  to="/shop"
                  className="pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline"
                >
                  Shop Materials for Similar Work <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
