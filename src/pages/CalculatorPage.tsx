import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Calculator, ShoppingCart, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatNumber } from '../utils/format';

export const CalculatorPage: React.FC = () => {
  const { products, addToCart } = useStore();
  const [tab, setTab] = useState<'blocks' | 'concrete'>('blocks');

  // Block calculator state
  const [wallLengthFt, setWallLengthFt] = useState(20);
  const [wallHeightFt, setWallHeightFt] = useState(10);
  const [deductionSqFt, setDeductionSqFt] = useState(21);
  const [blockType, setBlockType] = useState<'solid-concrete-blocks' | 'aac-blocks'>(
    'solid-concrete-blocks'
  );
  const [blockLengthMm, setBlockLengthMm] = useState(400);
  const [blockHeightMm, setBlockHeightMm] = useState(200);
  const [wastagePct, setWastagePct] = useState(5);
  const [addedToCart, setAddedToCart] = useState(false);

  // Concrete calculator state
  const [slabLengthFt, setSlabLengthFt] = useState(20);
  const [slabWidthFt, setSlabWidthFt] = useState(15);
  const [slabThicknessIn, setSlabThicknessIn] = useState(5);
  const [mixRatio, setMixRatio] = useState<'M20' | 'M15'>('M20');

  const selectedProduct = products.find((p) => p.slug === blockType);
  const effectiveUnitPrice =
    selectedProduct?.variants[0]?.price || selectedProduct?.basePrice || 0;

  const handleBlockTypeChange = (slug: 'solid-concrete-blocks' | 'aac-blocks') => {
    setBlockType(slug);
    if (slug === 'aac-blocks') {
      setBlockLengthMm(600);
      setBlockHeightMm(200);
    } else {
      setBlockLengthMm(400);
      setBlockHeightMm(200);
    }
  };

  const blockResults = useMemo(() => {
    const grossAreaSqFt = Math.max(0, wallLengthFt * wallHeightFt);
    const netAreaSqFt = Math.max(0, grossAreaSqFt - deductionSqFt);
    const netAreaSqM = netAreaSqFt * 0.092903;
    const blockFaceAreaSqM = ((blockLengthMm + 10) / 1000) * ((blockHeightMm + 10) / 1000);
    const rawBlocks = blockFaceAreaSqM > 0 ? netAreaSqM / blockFaceAreaSqM : 0;
    const totalBlocks = Math.ceil(rawBlocks * (1 + wastagePct / 100));
    const estimatedCost = totalBlocks * effectiveUnitPrice;
    return { grossAreaSqFt, netAreaSqFt, totalBlocks, estimatedCost };
  }, [wallLengthFt, wallHeightFt, deductionSqFt, blockLengthMm, blockHeightMm, wastagePct, effectiveUnitPrice]);

  const concreteResults = useMemo(() => {
    const wetVolumeCuFt = slabLengthFt * slabWidthFt * (slabThicknessIn / 12);
    const wetVolumeCuM = wetVolumeCuFt * 0.0283168;
    const dryVolumeCuM = wetVolumeCuM * 1.54;
    // M20 = 1 : 1.5 : 3 (sum 5.5), M15 = 1 : 2 : 4 (sum 7)
    const partsSum = mixRatio === 'M20' ? 5.5 : 7;
    const sandPart = mixRatio === 'M20' ? 1.5 : 2;
    const jellyPart = mixRatio === 'M20' ? 3 : 4;

    const cementBags = Math.ceil(((1 / partsSum) * dryVolumeCuM * 1440) / 50);
    const mSandCuFt = ((sandPart / partsSum) * dryVolumeCuM) * 35.3147;
    const jellyCuFt = ((jellyPart / partsSum) * dryVolumeCuM) * 35.3147;

    return {
      wetVolumeCuFt,
      cementBags,
      mSandUnits: (mSandCuFt / 100).toFixed(2),
      jellyUnits: (jellyCuFt / 100).toFixed(2),
    };
  }, [slabLengthFt, slabWidthFt, slabThicknessIn, mixRatio]);

  const handleAddCalculatedBlocks = () => {
    if (!selectedProduct || blockResults.totalBlocks <= 0) return;
    addToCart(selectedProduct.id, selectedProduct.variants[0]?.id, blockResults.totalBlocks);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1800);
  };

  return (
    <div className="bg-brand-surface min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-sky-soft px-3 py-1 rounded-full">
            Smart Construction Tool
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy mt-3 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-brand-blue" />
            Construction Material Calculator
          </h1>
          <p className="text-slate-600 mt-2">
            Estimate approximate block quantities, concrete materials, and cost using current
            configured rates.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-sm text-amber-900">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Estimate Notice:</strong> All calculations shown below are approximate material
            estimates for planning purposes and are <strong>not structural engineering guarantees</strong>.
            Always verify final quantities with your site engineer or mason.
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setTab('blocks')}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition ${
              tab === 'blocks'
                ? 'bg-brand-blue text-white shadow'
                : 'bg-white text-brand-navy border border-slate-200'
            }`}
          >
            Wall Block Estimator (Solid / AAC)
          </button>
          <button
            onClick={() => setTab('concrete')}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition ${
              tab === 'concrete'
                ? 'bg-brand-blue text-white shadow'
                : 'bg-white text-brand-navy border border-slate-200'
            }`}
          >
            Concrete &amp; Aggregate Estimator
          </button>
        </div>

        {tab === 'blocks' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
              <h2 className="font-display font-bold text-xl text-brand-navy">
                Wall &amp; Block Dimensions
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Wall Length (ft)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={wallLengthFt}
                    onChange={(e) => setWallLengthFt(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Wall Height (ft)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={wallHeightFt}
                    onChange={(e) => setWallHeightFt(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Door / Window Deduction (sq.ft)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={deductionSqFt}
                    onChange={(e) => setDeductionSqFt(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Wastage Allowance (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={25}
                    value={wastagePct}
                    onChange={(e) => setWastagePct(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Block Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleBlockTypeChange('solid-concrete-blocks')}
                    className={`p-3 rounded-xl border text-left text-sm font-bold ${
                      blockType === 'solid-concrete-blocks'
                        ? 'border-brand-blue bg-brand-sky-soft/40 text-brand-blue'
                        : 'border-slate-200 text-brand-navy'
                    }`}
                  >
                    Solid Concrete Blocks
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBlockTypeChange('aac-blocks')}
                    className={`p-3 rounded-xl border text-left text-sm font-bold ${
                      blockType === 'aac-blocks'
                        ? 'border-brand-blue bg-brand-sky-soft/40 text-brand-blue'
                        : 'border-slate-200 text-brand-navy'
                    }`}
                  >
                    AAC Blocks
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Block Face Length (mm)
                  </label>
                  <input
                    type="number"
                    min={100}
                    value={blockLengthMm}
                    onChange={(e) => setBlockLengthMm(Math.max(100, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Block Height (mm)
                  </label>
                  <input
                    type="number"
                    min={50}
                    value={blockHeightMm}
                    onChange={(e) => setBlockHeightMm(Math.max(50, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl p-6 shadow-card flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                  Estimated Requirement
                </span>
                <div>
                  <div className="text-4xl font-display font-extrabold text-brand-yellow">
                    {formatNumber(blockResults.totalBlocks)} Blocks
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Includes {wastagePct}% wastage allowance for {formatNumber(blockResults.netAreaSqFt)} sq.ft net wall area
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Gross Wall Area</span>
                    <span className="font-bold">{formatNumber(blockResults.grossAreaSqFt)} sq.ft</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Configured Unit Price</span>
                    <span className="font-bold">
                      {effectiveUnitPrice > 0
                        ? `${formatCurrency(effectiveUnitPrice)} / block`
                        : 'Configure in Admin'}
                    </span>
                  </div>
                  <div className="flex justify-between text-base pt-2 border-t border-white/10">
                    <span className="font-semibold">Estimated Cost</span>
                    <span className="font-display font-bold text-brand-yellow">
                      {effectiveUnitPrice > 0
                        ? formatCurrency(blockResults.estimatedCost)
                        : 'Price on Request'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleAddCalculatedBlocks}
                  disabled={blockResults.totalBlocks <= 0}
                  className="w-full py-3.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-sm flex items-center justify-center gap-2 transition"
                >
                  {addedToCart ? (
                    <>
                      <Check className="w-4 h-4" /> Added {blockResults.totalBlocks} Blocks to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" /> Add {blockResults.totalBlocks} Blocks to Cart
                    </>
                  )}
                </button>
                <Link
                  to="/contact"
                  className="block text-center text-xs text-brand-sky hover:underline"
                >
                  Need a bulk project quotation? Contact our team
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
              <h2 className="font-display font-bold text-xl text-brand-navy">
                Slab / Footing Concrete Dimensions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Length (ft)</label>
                  <input
                    type="number"
                    min={1}
                    value={slabLengthFt}
                    onChange={(e) => setSlabLengthFt(Math.max(1, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Width (ft)</label>
                  <input
                    type="number"
                    min={1}
                    value={slabWidthFt}
                    onChange={(e) => setSlabWidthFt(Math.max(1, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Thickness (inches)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={slabThicknessIn}
                    onChange={(e) => setSlabThicknessIn(Math.max(1, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Nominal Mix Grade
                  </label>
                  <select
                    value={mixRatio}
                    onChange={(e) => setMixRatio(e.target.value as 'M20' | 'M15')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  >
                    <option value="M20">M20 (1 : 1.5 : 3)</option>
                    <option value="M15">M15 (1 : 2 : 4)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl p-6 shadow-card space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                Approximate Material Estimate
              </span>
              <div className="space-y-3 pt-2 text-sm">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">Wet Concrete Volume</span>
                  <span className="font-bold">{formatNumber(concreteResults.wetVolumeCuFt)} cu.ft</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">Cement (50 kg bags)</span>
                  <span className="font-bold text-brand-yellow">{concreteResults.cementBags} Bags</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">M-Sand (100 CFT units)</span>
                  <span className="font-bold">{concreteResults.mSandUnits} Units</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-300">20mm Jelly (100 CFT units)</span>
                  <span className="font-bold">{concreteResults.jellyUnits} Units</span>
                </div>
              </div>
              <Link
                to="/products"
                className="block w-full text-center py-3.5 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm mt-4"
              >
                Order Cement, M-Sand &amp; Jelly
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
