import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductsPage: React.FC = () => {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc'>('featured');

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    if (slug === 'all') searchParams.delete('category');
    else searchParams.set('category', slug);
    setSearchParams(searchParams);
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.measurementUnit.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="bg-brand-surface min-h-screen">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
              Product Showcase
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-2">
              Construction Material Catalogue
            </h1>
            <p className="text-slate-200 mt-2 max-w-2xl">
              Explore specifications, available sizes, and applications for all Sakthi Murugan
              materials.
            </p>
          </div>
          <Link
            to="/shop"
            className="px-6 py-3.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-sm shadow-yellow inline-flex items-center gap-2 shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            Go to Online Shop
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search & Sort */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name, size, or unit..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="text-sm font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-brand-navy"
          >
            <option value="featured">Sort: Featured</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              selectedCategory === 'all'
                ? 'bg-brand-blue text-white shadow'
                : 'bg-white text-brand-navy border border-slate-200'
            }`}
          >
            All Categories ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                selectedCategory === cat.slug
                  ? 'bg-brand-blue text-white shadow'
                  : 'bg-white text-brand-navy border border-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all overflow-hidden flex flex-col"
            >
              <Link
                to={`/products/${product.slug}`}
                className="aspect-[16/10] bg-slate-50 overflow-hidden block"
              >
                <img
                  src={product.images[0]?.imageUrl || '/images/solid-blocks.jpg'}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                    Unit: Per {product.measurementUnit} &bull; {product.dimensions}
                  </span>
                  <h2 className="font-display font-bold text-xl text-brand-navy mt-1">
                    {product.name}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {product.shortDescription}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-sm font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
                  >
                    Discover More <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/shop/${product.slug}`}
                    className="px-4 py-2 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-xs"
                  >
                    Buy Online
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
