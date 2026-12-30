import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Check, Package } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();
  const defaultVariant = product.variants[0];
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    defaultVariant?.id
  );
  const [qty, setQty] = useState<number>(product.minOrderQty || 1);
  const [added, setAdded] = useState(false);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || defaultVariant;
  const price = activeVariant ? activeVariant.price : product.basePrice;
  const unit = activeVariant ? activeVariant.measurementUnit : product.measurementUnit;
  const image = activeVariant?.imageUrl || product.images[0]?.imageUrl || '/images/solid-blocks.jpg';

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product.id, activeVariant?.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image */}
      <Link
        to={`/shop/${product.slug}`}
        className="relative aspect-[4/3] bg-slate-50 overflow-hidden block"
      >
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
              product.isAvailable
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            {product.isAvailable ? 'Available' : 'Out of Stock'}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-brand-navy/85 backdrop-blur text-white text-xs font-semibold">
          Per {unit}
        </div>
      </Link>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <Link to={`/shop/${product.slug}`}>
          <h3 className="font-display font-bold text-lg text-brand-navy group-hover:text-brand-blue transition line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        {/* Variant selector if multiple */}
        {product.variants.length > 1 && (
          <div className="mt-3">
            <select
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue"
            >
              {product.variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-baseline justify-between">
          <div>
            {price > 0 ? (
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-display font-bold text-brand-blue">
                  {formatCurrency(price)}
                </span>
                <span className="text-xs text-slate-500">/ {unit}</span>
              </div>
            ) : (
              <span className="text-sm font-semibold text-brand-blue flex items-center gap-1">
                <Package className="w-4 h-4 text-brand-yellow" />
                Rate Configurable / Quote
              </span>
            )}
          </div>
          <span className="text-xs text-slate-500">Min: {product.minOrderQty}</span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <input
            type="number"
            min={product.minOrderQty || 1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            aria-label="Quantity"
            className="w-20 px-2.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-center text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
          <button
            onClick={handleAdd}
            disabled={!product.isAvailable}
            className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-brand-blue hover:bg-brand-blue-dark text-white disabled:opacity-50'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </>
            )}
          </button>
          <Link
            to={`/shop/${product.slug}`}
            className="p-2.5 rounded-xl border border-slate-200 text-brand-navy hover:bg-brand-yellow hover:border-brand-yellow transition"
            title="View Details"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
