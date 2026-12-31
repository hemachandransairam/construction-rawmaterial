import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  BadgeIndianRupee,
  Headphones,
  Check,
  CheckCircle2,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Factory,
  BookOpen,
  MapPin,
  Phone,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Interactive3DBlock } from '../components/Interactive3DBlock';

export const HomePage: React.FC = () => {
  const {
    heroSlides,
    products,
    projects,
    resources,
    companySettings,
    submitQuoteRequest,
  } = useStore();

  const [slideIdx, setSlideIdx] = useState(0);
  const [mfgStage, setMfgStage] = useState(0);
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [blueprintType, setBlueprintType] = useState<
    'house' | 'commercial' | 'compound' | 'drainage'
  >('house');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  // Interactive Mini-Calculator state
  const [quickLen, setQuickLen] = useState(20);
  const [quickHt, setQuickHt] = useState(10);
  const quickBlocks = Math.ceil(((quickLen * quickHt * 0.092903) / (0.41 * 0.21)) * 1.05);

  // Quick Contact Form state
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cProduct, setCProduct] = useState('');
  const [cQty, setCQty] = useState('');
  const [cLocation, setCLocation] = useState('');
  const [cMessage, setCMessage] = useState('');
  const [cSubmitted, setCSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const currentSlide = heroSlides[slideIdx] || heroSlides[0];

  const mfgStages = [
    {
      step: '01',
      title: 'Concrete Block Production',
      desc: 'Precision-molded solid and AAC blocks with uniform edges for faster, cleaner masonry.',
      img: '/images/solid-blocks.jpg',
    },
    {
      step: '02',
      title: 'Weather-Protected Cement Handling',
      desc: 'Raised-pallet dry storage ensuring fresh, lump-free cement bags ready for site dispatch.',
      img: '/images/cement.jpg',
    },
    {
      step: '03',
      title: 'Aggregate & Sand Grading',
      desc: 'Cleanly crushed grey granite jelly and washed M-Sand / B-Sand for structural concrete mixes.',
      img: '/images/jelly.jpg',
    },
    {
      step: '04',
      title: 'Precast Storage & Dispatch',
      desc: 'Organized yard staging for compound wall slabs and RCC rings with coordinated transport.',
      img: '/images/compound-slabs.jpg',
    },
  ];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitQuoteRequest({
      name: cName,
      phone: cPhone,
      email: cEmail,
      companyName: '',
      city: cLocation,
      productInterest: cProduct,
      quantityRequired: cQty,
      itemsSummary: `${cProduct || 'General Enquiry'} (${cQty || 'Qty TBD'})`,
      message: cMessage,
    });
    setCSubmitted(true);
    setCName('');
    setCPhone('');
    setCEmail('');
    setCProduct('');
    setCQty('');
    setCLocation('');
    setCMessage('');
  };

  const trustHighlights = [
    { icon: Truck, title: 'FAST & RELIABLE DELIVERY', desc: 'On-time shipping to your site' },
    { icon: ShieldCheck, title: 'SUPERIOR QUALITY', desc: 'Consistent construction-grade materials' },
    { icon: BadgeIndianRupee, title: 'COMPETITIVE PRICING', desc: 'Best value for retail & bulk' },
    { icon: Headphones, title: 'EXPERT SUPPORT', desc: "We're here to help you build" },
  ];

  const whyChoosePoints = [
    { title: 'Multiple Construction Materials', desc: 'Cement, blocks, sand, jelly, steel, slabs & rings.' },
    { title: 'Quality-Focused Products', desc: 'Clean grading and uniform block dimensions.' },
    { title: 'Reliable Supply', desc: 'Ready stock for residential and commercial builds.' },
    { title: 'Customer-Focused Service', desc: 'Dedicated support for builders & homeowners.' },
    { title: 'Bulk Order Support', desc: 'Custom quotations and staged site deliveries.' },
    { title: 'Delivery Coordination', desc: 'Vehicle planning matched to site access.' },
  ];

  const visibleProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === projectFilter);

  const whatsappUrl = `https://wa.me/${companySettings.whatsapp.replace(/\D/g, '')}`;

  const blueprintMap = {
    house: [
      { stage: 'Foundation & RCC', items: 'Cement, 20mm Jelly, M-Sand, TMT Steel', slug: 'cement' },
      { stage: 'Load & Partition Walls', items: 'Solid Blocks (4"/6"/8") or AAC Blocks', slug: 'solid-concrete-blocks' },
      { stage: 'Plastering & Finish', items: 'Fine B-Sand, PPC Cement', slug: 'b-sand' },
      { stage: 'Ventilation & Utility', items: 'Precast Exhaust Fan, RCC Rings', slug: 'exhaust-fan' },
    ],
    commercial: [
      { stage: 'Structural Frame', items: 'TMT Steel (12mm–20mm), OPC 53 Cement', slug: 'steel' },
      { stage: 'Lightweight Walls', items: 'AAC Blocks (6"/8"/9") for lower dead load', slug: 'aac-blocks' },
      { stage: 'Concrete Mixing', items: 'M-Sand & Graded 20mm / 12mm Jelly', slug: 'm-sand' },
      { stage: 'Site Drainage', items: 'RCC Rings & 40mm Sub-base Jelly', slug: 'rcc-rings' },
    ],
    compound: [
      { stage: 'Perimeter Panels', items: 'Precast Compound Wall Slabs (6ft / 7ft)', slug: 'compound-wall-slabs' },
      { stage: 'Support Pillars', items: 'Grooved RCC Pillar Posts (8ft)', slug: 'compound-wall-slabs' },
      { stage: 'Masonry Base', items: '8 Inch Solid Concrete Blocks', slug: 'solid-concrete-blocks' },
      { stage: 'Post Grouting', items: 'Cement, M-Sand & 6mm / 12mm Jelly', slug: 'jelly-grey-aggregate' },
    ],
    drainage: [
      { stage: 'Well & Septic Chambers', items: 'RCC Rings (2 ft, 2.5 ft, 3 ft, 4 ft)', slug: 'rcc-rings' },
      { stage: 'Filter Bed', items: '40mm & 20mm Grey Granite Jelly', slug: 'jelly-grey-aggregate' },
      { stage: 'Joint Sealing', items: 'Cement & Fine Plastering B-Sand', slug: 'b-sand' },
      { stage: 'Air & Vent Ducts', items: 'Precast Concrete Exhaust Fan Units', slug: 'exhaust-fan' },
    ],
  };

  return (
    <div className="bg-white overflow-x-hidden">
      {/* Live Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-brand-yellow origin-left z-[60]"
      />
      {/* SECTION 2: BRIGHT SPLIT-FADE HERO BANNER WITH FLOATING GLASS CARD */}
      <section className="relative bg-white overflow-hidden lg:h-[540px] lg:flex lg:items-center">
        {/* Right-side visual with standard inline WebkitMaskImage + maskImage for 100% browser support */}
        <div
          className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[62%] pointer-events-none"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 26%)',
            maskImage: 'linear-gradient(to right, transparent 0%, black 26%)',
          }}
        >
          <img
            src={currentSlide.imageUrl}
            alt={currentSlide.headline}
            fetchPriority="high"
            decoding="async"
            className="w-full h-64 sm:h-80 lg:h-full object-cover object-center transition-opacity duration-500"
          />
        </div>

        {/* Floating Glassmorphic Quick-Stat Card (positioned clear of WhatsApp button) */}
        <div className="hidden lg:flex items-center gap-4 absolute top-8 right-8 z-20 bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-card rounded-xl px-5 py-3.5">
          <div className="w-10 h-10 rounded-lg bg-brand-yellow text-brand-navy font-display font-extrabold text-lg flex items-center justify-center shadow-sm">
            10+
          </div>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wide text-brand-navy">
              Complete Material Supply
            </div>
            <div className="text-[11px] text-slate-600">
              Cement, Blocks, Sand, Jelly, Steel &amp; Precast
            </div>
          </div>
          <Link
            to="/resources"
            className="ml-2 px-3 py-1.5 rounded-md bg-brand-blue text-white text-[11px] font-bold uppercase tracking-wider hover:bg-brand-blue-dark transition"
          >
            Calculator &rarr;
          </Link>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-0 relative z-10 w-full">
          <div className="max-w-xl space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id + '-copy'}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-sky-soft border border-brand-sky/30 text-brand-blue text-[11px] font-extrabold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
                  {companySettings.brandStatement} &bull; {companySettings.name}
                </div>

                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-tight uppercase">
                  <span className="text-brand-navy block">
                    {currentSlide.headline.split('.')[0]}.
                  </span>
                  <span className="text-brand-blue relative inline-block mt-1">
                    {currentSlide.headline.split('.')[1]
                      ? currentSlide.headline.split('.').slice(1).join('.').trim()
                      : 'LIVE BETTER.'}
                    <span className="block h-1.5 w-24 bg-brand-yellow rounded-full mt-2" />
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                  {currentSlide.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to={currentSlide.ctaLink}
                    className="px-6 py-3.5 rounded-lg bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md hover:-translate-y-0.5 transition"
                  >
                    {currentSlide.ctaLabel}
                    <ArrowRight className="w-4 h-4 text-brand-yellow" />
                  </Link>
                  <Link
                    to="/contact"
                    className="px-6 py-3.5 rounded-lg bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-xs uppercase tracking-wider shadow-yellow hover:-translate-y-0.5 transition"
                  >
                    Request a Quote
                  </Link>
                </div>

                {/* 3 Inline Checkmarks */}
                <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-brand-blue" /> Fast Delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-brand-blue" /> Quality Guaranteed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-brand-blue" /> Expert Support
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 3: ELEVATED FLOATING 4-COLUMN TRUST HIGHLIGHTS BAR */}
      <section className="relative z-20 -mt-7 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
          {trustHighlights.map((item) => (
            <div
              key={item.title}
              className="py-5 px-5 flex items-center gap-3.5 hover:bg-brand-sky-soft/35 transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-yellow/25 border border-brand-yellow text-brand-blue flex items-center justify-center shrink-0 group-hover:bg-brand-blue group-hover:text-brand-yellow transition">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xs tracking-wide uppercase text-brand-navy">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIVE ARCHITECTURAL MATERIAL TICKER */}
      <div className="mt-8 bg-brand-navy text-white py-2.5 border-y border-brand-blue-dark overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 font-display font-bold text-xs tracking-widest uppercase">
          {[
            'CEMENT',
            'JELLY (6MM • 12MM • 20MM • 40MM)',
            'TMT STEEL (6MM – 20MM)',
            'SOLID CONCRETE BLOCKS',
            'AAC BLOCKS (4" – 9")',
            'M-SAND',
            'B-SAND',
            'COMPOUND WALL SLABS',
            'RCC RINGS (2FT – 4FT)',
            'EXHAUST FAN',
            'CEMENT',
            'JELLY (6MM • 12MM • 20MM • 40MM)',
            'TMT STEEL (6MM – 20MM)',
            'SOLID CONCRETE BLOCKS',
          ].map((label, idx) => (
            <span key={idx} className="flex items-center gap-8 shrink-0">
              <span>{label}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 4: MINIMAL SHOP BY CATEGORY GRID */}
      <section className="py-12 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 mb-7">
            <span className="h-px bg-slate-300 flex-1" />
            <h2 className="font-display font-extrabold text-base sm:text-lg uppercase tracking-wider text-brand-navy text-center shrink-0">
              Shop By Category
            </h2>
            <span className="h-px bg-slate-300 flex-1" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-lg border border-slate-200/90 p-2.5 shadow-sm hover:shadow-card hover:border-brand-blue/60 transition-all duration-200 flex flex-col justify-between"
              >
                <Link
                  to={`/products/${product.slug}`}
                  className="relative aspect-[16/10] bg-slate-50 rounded overflow-hidden block mb-2.5"
                >
                  <img
                    src={product.images[0]?.imageUrl || '/images/solid-blocks.jpg'}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-brand-navy/85 text-brand-yellow text-[9px] font-bold uppercase opacity-0 group-hover:opacity-100 transition">
                    Per {product.measurementUnit}
                  </span>
                </Link>
                <div className="text-center flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <h3 className="font-display font-extrabold text-[11px] sm:text-xs uppercase tracking-wide text-brand-navy line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-snug">
                      {product.shortDescription}
                    </p>
                  </div>
                  <Link
                    to={`/products/${product.slug}`}
                    className="w-full py-1.5 px-2 rounded bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-[10px] uppercase tracking-wider inline-flex items-center justify-center gap-1 transition"
                  >
                    View Products <ArrowRight className="w-3 h-3 text-brand-yellow" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* INTERACTIVE 3D BLOCK EXPLORER */}
          <div className="mt-10">
            <Interactive3DBlock />
          </div>

          {/* EXPERT BANNER STRIP (Matching reference bottom banner) */}
          <div className="mt-10 bg-brand-sky-soft/45 rounded-xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-3 h-36 lg:h-full bg-slate-100">
              <img
                src="/images/hero-construction.jpg"
                alt="Construction site guidance"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6">
              <h3 className="font-display font-extrabold text-lg uppercase text-brand-navy">
                Need Help Choosing the Right Materials?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                Our team is ready to assist you with product selection, quantity estimates, and
                competitive quotes for your construction project.
              </p>
            </div>
            <div className="lg:col-span-3 p-6 flex flex-col items-start lg:items-end justify-center gap-2.5">
              <Link
                to="/contact"
                className="w-full lg:w-auto px-5 py-3 rounded-md bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition"
              >
                Talk to an Expert <ArrowRight className="w-4 h-4 text-brand-yellow" />
              </Link>
              <div className="text-xs font-bold text-brand-navy flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-brand-blue" />
                {companySettings.phone}
                {companySettings.secondaryPhone ? `, ${companySettings.secondaryPhone}` : ''}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ABOUT SAKTHI MURUGAN */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              About {companySettings.name}
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy leading-tight">
              Building Trust Through Quality Materials.
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {companySettings.aboutStory}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {companySettings.aboutValues.map((v) => (
                <div key={v} className="flex items-start gap-2.5 p-3 rounded-lg bg-brand-surface border border-slate-200/80">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span className="text-xs font-semibold text-brand-navy">{v}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="px-6 py-3 rounded-lg bg-brand-blue text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
              >
                Read More About Us <ArrowRight className="w-4 h-4 text-brand-yellow" />
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3 rounded-lg bg-brand-yellow text-brand-navy font-bold text-xs uppercase tracking-wider"
              >
                Visit Online Shop
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="/images/solid-blocks.jpg"
              alt="Solid Blocks"
              className="rounded-xl border border-slate-200 w-full h-48 object-cover bg-slate-50"
            />
            <img
              src="/images/cement.jpg"
              alt="Cement"
              className="rounded-xl border border-slate-200 w-full h-48 object-cover bg-slate-50"
            />
            <img
              src="/images/aac-blocks.jpg"
              alt="AAC Blocks"
              className="rounded-xl border border-slate-200 w-full h-48 object-cover bg-slate-50"
            />
            <img
              src="/images/rcc-rings.jpg"
              alt="RCC Rings"
              className="rounded-xl border border-slate-200 w-full h-48 object-cover bg-slate-50"
            />
          </div>
        </div>
      </section>

      {/* SECTION 6: MANUFACTURING & QUALITY */}
      <section className="py-16 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow inline-flex items-center gap-1.5">
                <Factory className="w-4 h-4" /> Manufacturing &amp; Quality
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-2">
                Quality Materials. Stronger Foundations.
              </h2>
            </div>
            <Link
              to="/manufacturing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs uppercase tracking-wider font-bold transition shrink-0"
            >
              View Manufacturing Page <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {mfgStages.map((stage, idx) => (
                <button
                  key={stage.step}
                  onClick={() => setMfgStage(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition ${
                    mfgStage === idx
                      ? 'bg-brand-blue border-brand-yellow shadow-lg'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-display font-extrabold text-brand-yellow">
                      {stage.step}
                    </span>
                    <span className="font-display font-bold text-base text-white">{stage.title}</span>
                  </div>
                  {mfgStage === idx && (
                    <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{stage.desc}</p>
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-brand-blue-dark shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mfgStages[mfgStage].step}
                    src={mfgStages[mfgStage].img}
                    alt={mfgStages[mfgStage].title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE PROJECT MATERIAL BLUEPRINT */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              Interactive Project Blueprint
            </span>
            <h2 className="font-display font-extrabold text-3xl text-brand-navy mt-1">
              Select Your Project Type
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'house', label: 'Individual House' },
              { id: 'commercial', label: 'Commercial Build' },
              { id: 'compound', label: 'Compound Wall' },
              { id: 'drainage', label: 'Drainage & Well' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setBlueprintType(tab.id as typeof blueprintType)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  blueprintType === tab.id
                    ? 'bg-brand-blue text-white shadow'
                    : 'bg-brand-surface text-brand-navy border border-slate-200 hover:border-brand-blue'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={blueprintType}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {blueprintMap[blueprintType].map((step, i) => (
              <Link
                key={step.stage}
                to={`/shop/${step.slug}`}
                className="group p-5 rounded-2xl bg-brand-surface border border-slate-200 hover:border-brand-blue hover:bg-white hover:shadow-card transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-display font-extrabold px-2.5 py-1 rounded-lg bg-brand-yellow/30 text-brand-navy">
                      Stage 0{i + 1}
                    </span>
                    <ArrowRight className="w-4 h-4 text-brand-blue opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition" />
                  </div>
                  <h3 className="font-display font-bold text-base text-brand-navy">{step.stage}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{step.items}</p>
                </div>
                <span className="mt-4 text-[11px] font-bold text-brand-blue uppercase tracking-wider">
                  Shop Stage Materials &rarr;
                </span>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* SECTION 8: PROJECTS & APPLICATIONS */}
      <section className="py-16 bg-brand-surface border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Our Projects &amp; Applications
              </span>
              <h2 className="font-display font-extrabold text-3xl text-brand-navy mt-1">
                Construction Applications
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-xs font-bold uppercase tracking-wider text-brand-blue hover:underline inline-flex items-center gap-1"
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {['All', 'Residential Construction', 'Commercial Construction', 'Compound Wall Construction', 'Infrastructure'].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                    projectFilter === cat
                      ? 'bg-brand-blue text-white'
                      : 'bg-white text-brand-navy border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleProjects.slice(0, 3).map((proj) => (
              <Link
                key={proj.id}
                to="/projects"
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-card transition"
              >
                <img
                  src={proj.imageUrl}
                  alt={proj.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                    {proj.category}
                  </span>
                  <h3 className="font-display font-bold text-base text-brand-navy mt-1">{proj.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: RESOURCES & QUICK BLOCK CALCULATOR */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Resources &amp; Guides
            </span>
            <h2 className="font-display font-extrabold text-3xl text-brand-navy">
              Material Guides &amp; Smart Estimators
            </h2>
            <div className="space-y-2.5">
              {resources.slice(0, 3).map((r) => (
                <Link
                  key={r.id}
                  to="/resources"
                  className="block p-4 rounded-xl bg-brand-surface border border-slate-200 hover:border-brand-blue transition"
                >
                  <div className="font-bold text-sm text-brand-navy">{r.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{r.summary}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-brand-navy rounded-2xl p-7 text-white shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                  Quick Material Estimator
                </div>
                <h3 className="font-display font-bold text-xl mt-1">Solid Block Calculator</h3>
              </div>
              <Calculator className="w-7 h-7 text-brand-yellow" />
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Wall Length</span>
                  <span className="text-brand-yellow">{quickLen} ft</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={quickLen}
                  onChange={(e) => setQuickLen(Number(e.target.value))}
                  className="w-full accent-brand-yellow"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Wall Height</span>
                  <span className="text-brand-yellow">{quickHt} ft</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={20}
                  value={quickHt}
                  onChange={(e) => setQuickHt(Number(e.target.value))}
                  className="w-full accent-brand-yellow"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-300">Approximate Blocks (incl. 5% wastage)</div>
                <div className="text-2xl font-display font-extrabold text-brand-yellow">
                  ~{quickBlocks} Blocks
                </div>
              </div>
              <Link
                to="/resources"
                className="px-4 py-2.5 rounded-lg bg-brand-yellow text-brand-navy font-bold text-xs uppercase shrink-0"
              >
                All 5 Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: CONTACT AND ENQUIRY */}
      <section className="py-16 bg-brand-surface border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Contact &amp; Enquiry
              </span>
              <h2 className="font-display font-extrabold text-3xl text-brand-navy">
                Let&apos;s Build Something Stronger Together.
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reach out for product enquiries, bulk quotations, or site delivery coordination.
              </p>

              <div className="space-y-3 text-sm text-brand-navy pt-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-1" />
                  <span>{companySettings.address}</span>
                </div>
                <div className="flex items-center gap-2.5 font-bold">
                  <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>
                    {companySettings.phone}
                    {companySettings.secondaryPhone ? `, ${companySettings.secondaryPhone}` : ''}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
                </a>
                <a
                  href={companySettings.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-brand-navy font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-brand-blue" /> Google Maps
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              {cSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-display font-bold text-xl text-brand-navy">
                    Enquiry Submitted!
                  </h3>
                  <p className="text-sm text-slate-600">
                    Thank you for contacting Sakthi Murugan. Our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setCSubmitted(false)}
                    className="px-5 py-2.5 rounded-lg bg-brand-blue text-white font-bold text-xs uppercase"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    placeholder="Customer Name *"
                    className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm"
                  />
                  <input
                    required
                    value={cPhone}
                    onChange={(e) => setCPhone(e.target.value)}
                    placeholder="Mobile Number *"
                    className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm"
                  />
                  <input
                    type="email"
                    value={cEmail}
                    onChange={(e) => setCEmail(e.target.value)}
                    placeholder="Email Address"
                    className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm"
                  />
                  <input
                    value={cProduct}
                    onChange={(e) => setCProduct(e.target.value)}
                    placeholder="Product Interested In"
                    className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm"
                  />
                  <input
                    value={cQty}
                    onChange={(e) => setCQty(e.target.value)}
                    placeholder="Quantity Required"
                    className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm"
                  />
                  <input
                    value={cLocation}
                    onChange={(e) => setCLocation(e.target.value)}
                    placeholder="Delivery Location / City"
                    className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm"
                  />
                  <textarea
                    rows={3}
                    value={cMessage}
                    onChange={(e) => setCMessage(e.target.value)}
                    placeholder="Message or project requirements..."
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm"
                  />
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="px-7 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition"
                    >
                      <Send className="w-4 h-4 text-brand-yellow" /> Submit Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
