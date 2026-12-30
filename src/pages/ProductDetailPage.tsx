import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ShoppingCart,
  Zap,
  Package,
  Truck,
  Calculator,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();

  const product = products.find((p) => p.slug === slug);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(undefined);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id);
      setQuantity(product.minOrderQty || 1);
      setSelectedImageIdx(0);
      setManualImageOverride(null);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <h1 className="font-display font-bold text-2xl text-brand-navy">Product Not Found</h1>
        <p className="text-slate-600 mt-2">
          The requested construction material could not be found.
        </p>
        <Link
          to="/products"
          className="mt-5 px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm"
        >
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const unitPrice = activeVariant ? activeVariant.price : product.basePrice;
  const unit = activeVariant ? activeVariant.measurementUnit : product.measurementUnit;
  const dimensions = activeVariant ? activeVariant.dimensions : product.dimensions;
  const stock = activeVariant ? activeVariant.stockQuantity : product.stockQuantity;
  const totalAmount = unitPrice * quantity;
  const [manualImageOverride, setManualImageOverride] = useState<string | null>(null);

  const displayImage =
    manualImageOverride ||
    activeVariant?.imageUrl ||
    product.images[selectedImageIdx]?.imageUrl ||
    '/images/solid-blocks.jpg';

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product.id, activeVariant?.id, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product.id, activeVariant?.id, quantity);
    navigate('/checkout');
  };

  return (
    <div className="bg-brand-surface min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Materials
        </Link>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 relative">
                <img
                  src={displayImage}
                  alt={activeVariant ? `${product.name} - ${activeVariant.name}` : product.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                {activeVariant && (
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-brand-navy/85 backdrop-blur text-brand-yellow text-xs font-bold">
                    {activeVariant.dimensions}
                  </span>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto">
                  {product.images.map((img, idx) => (
                    <button
                      key={img.id}
                      onClick={() => {
                        setSelectedImageIdx(idx);
                        setManualImageOverride(img.imageUrl);
                      }}
                      className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition ${
                        displayImage === img.imageUrl ? 'border-brand-blue' : 'border-slate-200'
                      }`}
                    >
                      <img src={img.imageUrl} alt={img.altText} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info & Dynamic Pricing */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      product.isAvailable
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {product.isAvailable ? `In Stock (${stock} ${unit}s)` : 'Out of Stock'}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-sky-soft text-brand-blue">
                    Unit: Per {unit}
                  </span>
                </div>

                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
                  {product.name}
                </h1>
                <p className="text-slate-600 mt-3 leading-relaxed">{product.description}</p>
              </div>

              {/* Variants */}
              {product.variants.length > 0 && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Select Size / Variant
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => {
                          setSelectedVariantId(variant.id);
                          setManualImageOverride(null);
                        }}
                        className={`p-3 rounded-xl border text-left transition ${
                          selectedVariantId === variant.id
                            ? 'border-brand-blue bg-brand-sky-soft/40 ring-2 ring-brand-blue/20'
                            : 'border-slate-200 hover:border-brand-blue/50'
                        }`}
                      >
                        <div className="font-bold text-sm text-brand-navy">{variant.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {variant.dimensions} &bull;{' '}
                          {variant.price > 0
                            ? `${formatCurrency(variant.price)} / ${variant.measurementUnit}`
                            : 'Rate Configurable'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Dynamic Total */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase">Unit Price</div>
                    <div className="text-2xl font-display font-bold text-brand-blue mt-0.5">
                      {unitPrice > 0 ? (
                        <>
                          {formatCurrency(unitPrice)}{' '}
                          <span className="text-sm font-normal text-slate-500">/ {unit}</span>
                        </>
                      ) : (
                        <span className="text-lg">Price on Request (Configurable in Admin)</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Quantity ({unit}s)
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-9 h-9 rounded-lg border border-slate-300 bg-white font-bold text-brand-navy hover:bg-slate-100"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                        className="w-24 h-9 rounded-lg border border-slate-300 text-center font-bold text-brand-navy"
                      />
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-9 h-9 rounded-lg border border-slate-300 bg-white font-bold text-brand-navy hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-sm font-semibold text-brand-navy">
                    Estimated Material Total ({quantity} &times; {unit})
                  </span>
                  <span className="text-2xl font-display font-extrabold text-brand-navy">
                    {unitPrice > 0 ? formatCurrency(totalAmount) : 'Quote / Confirmation'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.isAvailable}
                  className={`flex-1 py-4 px-6 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition ${
                    addedFeedback
                      ? 'bg-emerald-600 text-white'
                      : 'bg-brand-blue hover:bg-brand-blue-dark text-white disabled:opacity-50'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-5 h-5" /> Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" /> Add to Cart
                    </>
                  )}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={!product.isAvailable}
                  className="flex-1 py-4 px-6 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-base shadow-yellow flex items-center justify-center gap-2 transition disabled:opacity-50"
                >
                  <Zap className="w-5 h-5" /> Buy Now
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-brand-blue" />
                  Delivery charges confirmed by location &amp; volume
                </span>
                <Link
                  to="/calculator"
                  className="flex items-center gap-1.5 text-brand-blue font-semibold hover:underline"
                >
                  <Calculator className="w-4 h-4" />
                  Calculate Block Quantity
                </Link>
              </div>

              {/* Specifications */}
              <div className="pt-4 border-t border-slate-200">
                <h3 className="font-display font-bold text-lg text-brand-navy mb-3 flex items-center gap-2">
                  <Package className="w-5 h-5 text-brand-blue" />
                  Specifications &amp; Dimensions
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-500">Dimensions / Size</div>
                    <div className="text-sm font-bold text-brand-navy mt-0.5">{dimensions}</div>
                  </div>
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-xs text-slate-500">{key}</div>
                      <div className="text-sm font-bold text-brand-navy mt-0.5">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="font-display font-extrabold text-2xl text-brand-navy mb-6">
            Related Construction Materials
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
