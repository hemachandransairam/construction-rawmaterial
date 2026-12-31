import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Layers } from 'lucide-react';

interface BlockSpec {
  id: string;
  label: string;
  type: 'Solid Concrete' | 'AAC Lightweight';
  dimensions: string;
  thicknessPx: number;
  colorFront: string;
  colorTop: string;
  colorSide: string;
  slug: string;
  useCase: string;
}

const BLOCK_SPECS: BlockSpec[] = [
  {
    id: 'solid-4',
    label: '4" Solid',
    type: 'Solid Concrete',
    dimensions: '400 × 100 × 200 mm',
    thicknessPx: 34,
    colorFront: '#94A3B8',
    colorTop: '#CBD5E1',
    colorSide: '#64748B',
    slug: 'solid-concrete-blocks',
    useCase: 'Internal partition walls',
  },
  {
    id: 'solid-6',
    label: '6" Solid',
    type: 'Solid Concrete',
    dimensions: '400 × 150 × 200 mm',
    thicknessPx: 50,
    colorFront: '#94A3B8',
    colorTop: '#CBD5E1',
    colorSide: '#64748B',
    slug: 'solid-concrete-blocks',
    useCase: 'Standard exterior & load-bearing walls',
  },
  {
    id: 'solid-8',
    label: '8" Solid',
    type: 'Solid Concrete',
    dimensions: '400 × 200 × 200 mm',
    thicknessPx: 66,
    colorFront: '#94A3B8',
    colorTop: '#CBD5E1',
    colorSide: '#64748B',
    slug: 'solid-concrete-blocks',
    useCase: 'Heavy load-bearing & compound walls',
  },
  {
    id: 'aac-6',
    label: '6" AAC',
    type: 'AAC Lightweight',
    dimensions: '600 × 150 × 200 mm',
    thicknessPx: 52,
    colorFront: '#E2E8F0',
    colorTop: '#FFFFFF',
    colorSide: '#CBD5E1',
    slug: 'aac-blocks',
    useCase: 'Lightweight thermal-insulated walls',
  },
  {
    id: 'aac-9',
    label: '9" AAC',
    type: 'AAC Lightweight',
    dimensions: '600 × 225 × 200 mm',
    thicknessPx: 74,
    colorFront: '#E2E8F0',
    colorTop: '#FFFFFF',
    colorSide: '#CBD5E1',
    slug: 'aac-blocks',
    useCase: 'High-insulation exterior walls',
  },
];

export const Interactive3DBlock: React.FC = () => {
  const [selected, setSelected] = useState<BlockSpec>(BLOCK_SPECS[1]);
  const [tilt, setTilt] = useState({ x: -16, y: 26 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -16 - ny * 22, y: 26 + nx * 28 });
  };

  const resetTilt = () => setTilt({ x: -16, y: 26 });

  const w = selected.type === 'AAC Lightweight' ? 210 : 185;
  const h = 100;
  const d = selected.thicknessPx;

  return (
    <div className="bg-gradient-to-br from-brand-navy via-brand-blue-dark to-brand-blue rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-white/10 overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Controls */}
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-brand-yellow text-xs font-bold uppercase tracking-wider">
            <Box className="w-3.5 h-3.5" /> Interactive 3D Block Explorer
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
            Inspect Block Profiles in <span className="text-brand-yellow">Live 3D</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Move your cursor over the 3D block to rotate it and switch sizes below to compare wall
            thicknesses and dimensions.
          </p>

          <div className="flex flex-wrap gap-2">
            {BLOCK_SPECS.map((spec) => (
              <button
                key={spec.id}
                onClick={() => setSelected(spec)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  selected.id === spec.id
                    ? 'bg-brand-yellow text-brand-navy shadow-yellow'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                }`}
              >
                {spec.label}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">Material Type</span>
              <span className="font-bold text-brand-yellow">{selected.type}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">Dimensions</span>
              <span className="font-bold">{selected.dimensions}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">Best For</span>
              <span className="font-semibold text-brand-sky">{selected.useCase}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to={`/shop/${selected.slug}`}
              className="px-5 py-3 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-yellow transition"
            >
              Order {selected.label} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/resources"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition"
            >
              <Layers className="w-4 h-4 text-brand-yellow" /> Calculate Wall
            </Link>
          </div>
        </div>

        {/* Right 3D Interactive Stage */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          className="lg:col-span-6 h-72 sm:h-80 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
          style={{ perspective: '900px' }}
        >
          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            style={{
              transformStyle: 'preserve-3d',
              width: w,
              height: h,
              position: 'relative',
            }}
          >
            {/* Front Face */}
            <div
              className="absolute inset-0 rounded-sm border border-black/15 flex items-center justify-center shadow-inner transition-all duration-300"
              style={{
                backgroundColor: selected.colorFront,
                transform: `translateZ(${d / 2}px)`,
              }}
            >
              <span className="text-[11px] font-display font-extrabold uppercase tracking-widest text-brand-navy/60">
                {selected.label}
              </span>
            </div>

            {/* Back Face */}
            <div
              className="absolute inset-0 rounded-sm border border-black/15 transition-all duration-300"
              style={{
                backgroundColor: selected.colorSide,
                transform: `rotateY(180deg) translateZ(${d / 2}px)`,
              }}
            />

            {/* Top Face */}
            <div
              className="absolute left-0 right-0 rounded-sm border border-black/10 transition-all duration-300"
              style={{
                height: d,
                top: (h - d) / 2,
                backgroundColor: selected.colorTop,
                transform: `rotateX(90deg) translateZ(${h / 2}px)`,
              }}
            />

            {/* Bottom Face (with soft floor shadow) */}
            <div
              className="absolute left-0 right-0 rounded-sm transition-all duration-300"
              style={{
                height: d,
                top: (h - d) / 2,
                backgroundColor: '#1E293B',
                transform: `rotateX(-90deg) translateZ(${h / 2}px)`,
                boxShadow: '0 24px 40px rgba(0,0,0,0.45)',
              }}
            />

            {/* Right Side Face */}
            <div
              className="absolute top-0 bottom-0 rounded-sm border border-black/15 transition-all duration-300"
              style={{
                width: d,
                left: (w - d) / 2,
                backgroundColor: selected.colorSide,
                transform: `rotateY(90deg) translateZ(${w / 2}px)`,
              }}
            />

            {/* Left Side Face */}
            <div
              className="absolute top-0 bottom-0 rounded-sm border border-black/15 transition-all duration-300"
              style={{
                width: d,
                left: (w - d) / 2,
                backgroundColor: selected.colorSide,
                transform: `rotateY(-90deg) translateZ(${w / 2}px)`,
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
