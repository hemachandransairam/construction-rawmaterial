import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, BookOpen, Calculator, HelpCircle, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatNumber } from '../utils/format';

type CalcType = 'solid' | 'aac' | 'cement' | 'sand-jelly' | 'compound';

export const ResourcesPage: React.FC = () => {
  const { resources, products, addToCart } = useStore();
  const [activeCalc, setActiveCalc] = useState<CalcType>('solid');

  // Block calculators (Solid & AAC)
  const [wallLenFt, setWallLenFt] = useState(20);
  const [wallHtFt, setWallHtFt] = useState(10);
  const [deductSqFt, setDeductSqFt] = useState(21);
  const [wastagePct, setWastagePct] = useState(5);
  const [solidLenMm, setSolidLenMm] = useState(400);
  const [solidHtMm, setSolidHtMm] = useState(200);
  const [aacLenMm, setAacLenMm] = useState(600);
  const [aacHtMm, setAacHtMm] = useState(200);

  // Cement & Sand/Jelly calculators
  const [slabLenFt, setSlabLenFt] = useState(20);
  const [slabWidFt, setSlabWidFt] = useState(15);
  const [slabThickIn, setSlabThickIn] = useState(5);
  const [mixGrade, setMixGrade] = useState<'M20' | 'M15'>('M20');

  // Compound Wall Slab calculator
  const [fenceLenFt, setFenceLenFt] = useState(60);
  const [fenceHtFt, setFenceHtFt] = useState(6);
  const [panelLenFt, setPanelLenFt] = useState(6);
  const [panelHtFt, setPanelHtFt] = useState(1);

  const solidProd = products.find((p) => p.slug === 'solid-concrete-blocks');
  const aacProd = products.find((p) => p.slug === 'aac-blocks');
  const slabProd = products.find((p) => p.slug === 'compound-wall-slabs');

  const blockCalc = useMemo(() => {
    const netSqFt = Math.max(0, wallLenFt * wallHtFt - deductSqFt);
    const netSqM = netSqFt * 0.092903;
    const lenMm = activeCalc === 'aac' ? aacLenMm : solidLenMm;
    const htMm = activeCalc === 'aac' ? aacHtMm : solidHtMm;
    const faceSqM = ((lenMm + 10) / 1000) * ((htMm + 10) / 1000);
    const count = Math.ceil((faceSqM > 0 ? netSqM / faceSqM : 0) * (1 + wastagePct / 100));
    const prod = activeCalc === 'aac' ? aacProd : solidProd;
    const price = prod?.variants[0]?.price || prod?.basePrice || 0;
    return { netSqFt, count, cost: count * price, price, prod };
  }, [wallLenFt, wallHtFt, deductSqFt, wastagePct, activeCalc, solidLenMm, solidHtMm, aacLenMm, aacHtMm, solidProd, aacProd]);

  const concreteCalc = useMemo(() => {
    const wetCuFt = slabLenFt * slabWidFt * (slabThickIn / 12);
    const dryCuM = wetCuFt * 0.0283168 * 1.54;
    const parts = mixGrade === 'M20' ? 5.5 : 7;
    const sandPart = mixGrade === 'M20' ? 1.5 : 2;
    const jellyPart = mixGrade === 'M20' ? 3 : 4;
    const cementBags = Math.ceil(((1 / parts) * dryCuM * 1440) / 50);
    const mSandUnits = (((sandPart / parts) * dryCuM * 35.3147) / 100).toFixed(2);
    const jellyUnits = (((jellyPart / parts) * dryCuM * 35.3147) / 100).toFixed(2);
    return { wetCuFt, cementBags, mSandUnits, jellyUnits };
  }, [slabLenFt, slabWidFt, slabThickIn, mixGrade]);

  const compoundCalc = useMemo(() => {
    const bays = Math.ceil(fenceLenFt / Math.max(1, panelLenFt));
    const slabsPerBay = Math.ceil(fenceHtFt / Math.max(1, panelHtFt));
    const totalSlabs = bays * slabsPerBay;
    const totalPosts = bays + 1;
    return { bays, slabsPerBay, totalSlabs, totalPosts };
  }, [fenceLenFt, fenceHtFt, panelLenFt, panelHtFt]);

  return (
    <div className="bg-brand-surface min-h-screen">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
            Resources &amp; Estimators
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
            Construction Guides &amp; Material Calculators
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl">
            Estimate approximate quantities for blocks, cement, sand, aggregates, and compound wall
            slabs, and browse practical material selection guides.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* 5 INTERACTIVE CALCULATORS */}
        <section className="space-y-6">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-sm text-amber-900">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Approximate Estimates Only:</strong> Calculator outputs use configurable
              dimensions and are intended for planning estimates, not structural engineering
              guarantees.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'solid', label: '1. Solid Block Calculator' },
              { id: 'aac', label: '2. AAC Block Calculator' },
              { id: 'cement', label: '3. Cement Estimator' },
              { id: 'sand-jelly', label: '4. Sand & Aggregate Estimator' },
              { id: 'compound', label: '5. Compound Wall Slab Calculator' },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCalc(c.id as CalcType)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition ${
                  activeCalc === c.id
                    ? 'bg-brand-blue text-white shadow'
                    : 'bg-white text-brand-navy border border-slate-200'
                }`}
              >
                <Calculator className="w-4 h-4" />
                {c.label}
              </button>
            ))}
          </div>

          {(activeCalc === 'solid' || activeCalc === 'aac') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Wall Length (ft)</label>
                  <input type="number" value={wallLenFt} onChange={(e) => setWallLenFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Wall Height (ft)</label>
                  <input type="number" value={wallHtFt} onChange={(e) => setWallHtFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Openings Deduction (sq.ft)</label>
                  <input type="number" value={deductSqFt} onChange={(e) => setDeductSqFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Wastage (%)</label>
                  <input type="number" value={wastagePct} onChange={(e) => setWastagePct(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Block Length (mm)</label>
                  <input
                    type="number"
                    value={activeCalc === 'aac' ? aacLenMm : solidLenMm}
                    onChange={(e) =>
                      activeCalc === 'aac'
                        ? setAacLenMm(Number(e.target.value))
                        : setSolidLenMm(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Block Height (mm)</label>
                  <input
                    type="number"
                    value={activeCalc === 'aac' ? aacHtMm : solidHtMm}
                    onChange={(e) =>
                      activeCalc === 'aac'
                        ? setAacHtMm(Number(e.target.value))
                        : setSolidHtMm(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl p-6 space-y-4">
                <div className="text-xs font-bold uppercase text-brand-yellow">
                  Estimated {activeCalc === 'aac' ? 'AAC' : 'Solid'} Blocks
                </div>
                <div className="text-4xl font-display font-extrabold text-brand-yellow">
                  {formatNumber(blockCalc.count)} Blocks
                </div>
                <div className="text-xs text-slate-300">
                  Net Wall Area: {formatNumber(blockCalc.netSqFt)} sq.ft &bull; Estimated Cost:{' '}
                  {blockCalc.price > 0 ? formatCurrency(blockCalc.cost) : 'Configure rate in Admin'}
                </div>
                {blockCalc.prod && (
                  <button
                    onClick={() =>
                      addToCart(blockCalc.prod!.id, blockCalc.prod!.variants[0]?.id, blockCalc.count)
                    }
                    className="w-full py-3 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add Estimated Blocks to Cart
                  </button>
                )}
              </div>
            </div>
          )}

          {(activeCalc === 'cement' || activeCalc === 'sand-jelly') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Length (ft)</label>
                  <input type="number" value={slabLenFt} onChange={(e) => setSlabLenFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Width (ft)</label>
                  <input type="number" value={slabWidFt} onChange={(e) => setSlabWidFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Thickness (inches)</label>
                  <input type="number" value={slabThickIn} onChange={(e) => setSlabThickIn(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Mix Grade</label>
                  <select value={mixGrade} onChange={(e) => setMixGrade(e.target.value as 'M20' | 'M15')} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm">
                    <option value="M20">M20 (1 : 1.5 : 3)</option>
                    <option value="M15">M15 (1 : 2 : 4)</option>
                  </select>
                </div>
              </div>
              <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl p-6 space-y-3">
                <div className="text-xs font-bold uppercase text-brand-yellow">
                  Concrete &amp; Aggregate Estimate
                </div>
                <div className="flex justify-between text-sm py-1.5 border-b border-white/10">
                  <span>Cement (50 kg bags)</span>
                  <span className="font-bold text-brand-yellow">{concreteCalc.cementBags} Bags</span>
                </div>
                <div className="flex justify-between text-sm py-1.5 border-b border-white/10">
                  <span>M-Sand (100 CFT units)</span>
                  <span className="font-bold">{concreteCalc.mSandUnits} Units</span>
                </div>
                <div className="flex justify-between text-sm py-1.5">
                  <span>Jelly Aggregate (100 CFT units)</span>
                  <span className="font-bold">{concreteCalc.jellyUnits} Units</span>
                </div>
                <Link to="/shop" className="block w-full text-center py-3 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm mt-2">
                  Shop Cement, Sand &amp; Jelly
                </Link>
              </div>
            </div>
          )}

          {activeCalc === 'compound' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Perimeter Length (ft)</label>
                  <input type="number" value={fenceLenFt} onChange={(e) => setFenceLenFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Wall Height (ft)</label>
                  <input type="number" value={fenceHtFt} onChange={(e) => setFenceHtFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Slab Length (ft)</label>
                  <input type="number" value={panelLenFt} onChange={(e) => setPanelLenFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Slab Height (ft)</label>
                  <input type="number" value={panelHtFt} onChange={(e) => setPanelHtFt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
              </div>
              <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl p-6 space-y-3">
                <div className="text-xs font-bold uppercase text-brand-yellow">
                  Compound Wall Estimate
                </div>
                <div className="text-3xl font-display font-extrabold text-brand-yellow">
                  {compoundCalc.totalSlabs} Slabs &bull; {compoundCalc.totalPosts} Posts
                </div>
                <p className="text-xs text-slate-300">
                  {compoundCalc.bays} Bays &times; {compoundCalc.slabsPerBay} Slabs high
                </p>
                {slabProd && (
                  <button
                    onClick={() =>
                      addToCart(slabProd.id, slabProd.variants[0]?.id, compoundCalc.totalSlabs)
                    }
                    className="w-full py-3 rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm"
                  >
                    Add {compoundCalc.totalSlabs} Slabs to Cart
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* GUIDES, TIPS & FAQs */}
        <section className="space-y-6">
          <h2 className="font-display font-extrabold text-3xl text-brand-navy flex items-center gap-2.5">
            <BookOpen className="w-7 h-7 text-brand-blue" />
            Material Guides, Tips &amp; FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-sky-soft text-brand-blue">
                  <HelpCircle className="w-3 h-3" /> {item.type}
                </span>
                <h3 className="font-display font-bold text-lg text-brand-navy">{item.title}</h3>
                <p className="text-xs font-semibold text-slate-500">{item.summary}</p>
                <p className="text-sm text-slate-600 leading-relaxed pt-1">{item.content}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
