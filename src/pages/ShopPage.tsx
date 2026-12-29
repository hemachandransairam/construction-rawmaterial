import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ShoppingBag, Calculator } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ShopPage: React.FC = () => {
  const { products, categories, getCartDetails } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const { totalCount } = getCartDetails();

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'price-asc' | 'price-desc'>(
    'featured'
  );
  const [onlyAvailable, setOnlyAvailable] = useState(false);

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
    if (onlyAvailable) list = list.filter((p) => p.isAvailable);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.measurementUnit.toLowerCase().includes(q)
      );
    }
    const getPrice = (p: (typeof list)[0]) => p.variants[0]?.price ?? p.basePrice;
    if (sortBy === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'price-asc') list.sort((a, b) => getPrice(a) - getPrice(b));
    else if (sortBy === 'price-desc') list.sort((a, b) => getPrice(b) - getPrice(a));
    else list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    return list;
  }, [products, selectedCategory, searchQuery, sortBy, onlyAvailable]);

  return (
    <div className="bg-brand-surface min-h-screen">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
              Sakthi Murugan Online Store
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl mt-2">
              Shop Construction Materials Online
            </h1>
            <p className="text-slate-200 mt-2 text-sm sm:text-base max-w-2xl">
              Select product variants, enter exact quantities, see dynamic totals, and place orders
              or bulk confirmation requests.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/resources"
              className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-sm flex items-center gap-2"
            >
              <Calculator className="w-4 h-4 text-brand-yellow" />
              Material Calculators
            </Link>
            <Link
              to="/cart"
              className="px-5 py-2.5 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm flex items-center gap-2 shadow-yellow"
            >
              <ShoppingBag className="w-4 h-4" />
              View Cart ({totalCount})
            </Link>
          </div>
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
              placeholder="Search cement, solid blocks, AAC blocks, M sand, steel..."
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
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-brand-navy px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              In Stock Only
            </label>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-brand-blue" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="text-sm font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-brand-navy"
              >
                <option value="featured">Sort: Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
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
            All Materials ({products.length})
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
