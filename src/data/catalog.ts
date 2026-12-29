import {
  Category,
  CompanySettings,
  DeliveryRule,
  HeroSlide,
  Product,
  ProjectItem,
  ResourceArticle,
} from '../types';

export const DEFAULT_COMPANY_SETTINGS: CompanySettings = {
  name: 'Sakthi Murugan',
  fullName: 'Sakthi Murugan Cement, Concrete and Solid Blocks',
  tagline: 'Build Stronger... Live Better...',
  brandStatement: 'Your Trusted Construction Partner',
  phone: '+91 63812 62130',
  secondaryPhone: '8072599605',
  whatsapp: '916381262130',
  email: 'contact@sakthimurugan.com',
  address: '397/9 PIMS Road, Ganapathichettikulam, Kizhputhupattu',
  city: 'Puducherry / Tamil Nadu, India',
  gstNumber: '33DNXPN6550D1ZN',
  mapsUrl: 'https://maps.google.com',
  aboutStory:
    'Sakthi Murugan is a growing construction materials startup focused on supplying reliable cement, solid concrete blocks, AAC blocks, manufactured sand, aggregates, steel, compound wall slabs, and RCC rings for individual home builders, contractors, and construction businesses.',
  vision:
    'To become a dependable regional partner for structural and masonry materials by combining consistent product quality, transparent pricing, and coordinated site delivery.',
  mission:
    'To simplify construction material sourcing for homeowners, engineers, and contractors by offering essential building materials in one reliable destination.',
  manufacturingSummary:
    'Our operations focus on disciplined material handling, uniform block production, clean aggregate grading, and weather-protected cement storage. All specific plant details and confirmed quality processes can be updated directly from the Admin Dashboard.',
  aboutValues: [
    'Quality-focused materials checked for dimensional consistency',
    'Multiple essential construction products in one destination',
    'Transparent pricing and clear quantity estimation',
    'Coordinated site delivery for both retail and bulk orders',
  ],
  razorpayEnabled: false,
};

export const INITIAL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: 'Sakthi Murugan • Cement, Concrete & Solid Blocks',
    headline: 'Build Stronger. Live Better.',
    description:
      'Quality construction materials for stronger foundations and better buildings.',
    ctaLabel: 'Explore Our Products',
    ctaLink: '/products',
    imageUrl: '/images/hero-construction.jpg',
  },
  {
    id: 'slide-2',
    badge: 'Complete Construction Supply',
    headline: 'Everything Your Construction Needs. In One Place.',
    description:
      'Discover our range of cement, concrete blocks, aggregates and essential construction materials.',
    ctaLabel: 'Discover More',
    ctaLink: '/shop',
    imageUrl: '/images/solid-blocks.jpg',
  },
  {
    id: 'slide-3',
    badge: 'Your Trusted Construction Partner',
    headline: 'Your Trusted Construction Partner.',
    description:
      'The right materials, reliable supply and convenient ordering for your construction journey.',
    ctaLabel: 'Contact Us',
    ctaLink: '/contact',
    imageUrl: '/images/compound-slabs.jpg',
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-res',
    title: 'Residential Home Masonry & Foundations',
    category: 'Residential Construction',
    description:
      'Application showcase for solid concrete blocks, AAC blocks, OPC/PPC cement, M-Sand, B-Sand, and TMT steel in individual house construction.',
    imageUrl: '/images/hero-construction.jpg',
    location: 'Application Showcase',
    isConfirmedProject: false,
  },
  {
    id: 'proj-com',
    title: 'Commercial & Multi-Storey Framing',
    category: 'Commercial Construction',
    description:
      'Lightweight AAC blocks, structural TMT reinforcement bars, and graded 20mm jelly aggregates supporting commercial building requirements.',
    imageUrl: '/images/aac-blocks.jpg',
    location: 'Application Showcase',
    isConfirmedProject: false,
  },
  {
    id: 'proj-wall',
    title: 'Precast Compound Wall Fencing',
    category: 'Compound Wall Construction',
    description:
      'Precast reinforced concrete compound wall slabs and grooved RCC posts designed for rapid perimeter boundary installation.',
    imageUrl: '/images/compound-slabs.jpg',
    location: 'Application Showcase',
    isConfirmedProject: false,
  },
  {
    id: 'proj-infra',
    title: 'Wells, Septic & Drainage Infrastructure',
    category: 'Infrastructure',
    description:
      'Reinforced Cement Concrete (RCC) rings in multiple diameters for underground water storage, soak pits, and drainage chambers.',
    imageUrl: '/images/rcc-rings.jpg',
    location: 'Application Showcase',
    isConfirmedProject: false,
  },
  {
    id: 'proj-conc',
    title: 'Structural Concrete & Slab Pouring',
    category: 'Concrete Applications',
    description:
      'Washed M-Sand, crushed grey granite jelly, and fresh cement bags coordinated for consistent RCC concrete mixes.',
    imageUrl: '/images/jelly.jpg',
    location: 'Application Showcase',
    isConfirmedProject: false,
  },
];

export const INITIAL_RESOURCES: ResourceArticle[] = [
  {
    id: 'res-1',
    title: 'Solid Concrete Blocks vs. AAC Blocks: Selection Guide',
    type: 'guide',
    summary: 'How to choose between dense solid blocks and lightweight AAC blocks for your walls.',
    content:
      'Solid concrete blocks offer high compressive strength and are widely used for load-bearing walls, compound walls, and ground-floor masonry. AAC blocks are lightweight, thermally insulating, and help reduce dead load in framed multi-storey structures.',
  },
  {
    id: 'res-2',
    title: 'M-Sand vs. B-Sand: Using the Right Sand for Each Stage',
    type: 'guide',
    summary: 'Understanding particle grading for concreting versus smooth wall plastering.',
    content:
      'M-Sand (Manufactured Sand, 0–4.75 mm) is graded for RCC concrete and block masonry work. B-Sand (Plastering Sand, 0–2.36 mm) is finer and washed to deliver smooth interior and exterior plaster finishes.',
  },
  {
    id: 'res-3',
    title: 'Curing & Material Storage Tips on Site',
    type: 'tip',
    summary: 'Practical site practices to protect cement bags and improve masonry strength.',
    content:
      'Store cement bags on raised wooden pallets away from moisture and damp walls. Ensure concrete blocks and plastered surfaces receive proper curing as advised by your site engineer.',
  },
  {
    id: 'res-4',
    title: 'How are delivery charges calculated for heavy construction materials?',
    type: 'faq',
    summary: 'Delivery coordination for blocks, sand, aggregates, cement, and steel.',
    content:
      'Because heavy construction materials require specific vehicle capacities (tippers, flatbeds, or tempos) based on weight and unloading access, delivery charges are confirmed according to your site location and order quantity.',
  },
  {
    id: 'res-5',
    title: 'Can I request a custom quotation for bulk or ongoing site orders?',
    type: 'faq',
    summary: 'Bulk order support for contractors, builders, and civil engineers.',
    content:
      'Yes. You can submit a bulk quote request via the Contact page, or choose Manual Confirmation / Quotation at checkout so our team can coordinate staged deliveries and pricing.',
  },
];

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-cement',
    name: 'Cement',
    slug: 'cement',
    description: 'OPC & PPC grades for foundations, slabs, masonry, and plastering.',
    imageUrl: '/images/cement.jpg',
    sortOrder: 1,
  },
  {
    id: 'cat-jelly',
    name: 'Jelly (Grey Aggregate)',
    slug: 'jelly',
    description: 'Crushed blue metal granite aggregates in 12mm, 20mm, and 40mm sizes.',
    imageUrl: '/images/jelly.jpg',
    sortOrder: 2,
  },
  {
    id: 'cat-steel',
    name: 'Steel',
    slug: 'steel',
    description: 'High-strength TMT reinforcement bars for residential and commercial structures.',
    imageUrl: '/images/steel.jpg',
    sortOrder: 3,
  },
  {
    id: 'cat-solid-blocks',
    name: 'Solid Concrete Blocks',
    slug: 'solid-blocks',
    description: 'Dense, load-bearing precast concrete blocks in standard wall thicknesses.',
    imageUrl: '/images/solid-blocks.jpg',
    sortOrder: 4,
  },
  {
    id: 'cat-aac-blocks',
    name: 'AAC Blocks',
    slug: 'aac-blocks',
    description: 'Lightweight, thermally insulating autoclaved aerated concrete masonry blocks.',
    imageUrl: '/images/aac-blocks.jpg',
    sortOrder: 5,
  },
  {
    id: 'cat-m-sand',
    name: 'M Sand',
    slug: 'm-sand',
    description: 'Washed manufactured sand engineered as a consistent concrete-grade river sand alternative.',
    imageUrl: '/images/m-sand.jpg',
    sortOrder: 6,
  },
  {
    id: 'cat-b-sand',
    name: 'B Sand',
    slug: 'b-sand',
    description: 'Fine, double-washed plastering sand for smooth wall finishes and brickwork.',
    imageUrl: '/images/b-sand.jpg',
    sortOrder: 7,
  },
  {
    id: 'cat-compound-slabs',
    name: 'Compound Wall Slabs',
    slug: 'compound-wall-slabs',
    description: 'Precast reinforced concrete boundary wall slabs and grooved posts for rapid fencing.',
    imageUrl: '/images/compound-slabs.jpg',
    sortOrder: 8,
  },
  {
    id: 'cat-rcc-rings',
    name: 'RCC Rings',
    slug: 'rcc-rings',
    description: 'Reinforced Cement Concrete rings for wells, soak pits, septic tanks, and drainage.',
    imageUrl: '/images/rcc-rings.jpg',
    sortOrder: 9,
  },
];

export const INITIAL_DELIVERY_RULES: DeliveryRule[] = [
  {
    id: 'del-local',
    name: 'Local Zone Delivery',
    district: 'Local',
    pincodePrefix: '',
    baseCharge: 0,
    perUnitCharge: 0,
    requiresConfirmation: true,
    notes:
      'Delivery charges for heavy construction materials may require confirmation based on site distance, vehicle type, and order quantity.',
    isActive: true,
  },
  {
    id: 'del-bulk',
    name: 'Bulk Site Transport',
    district: 'Regional',
    pincodePrefix: '',
    baseCharge: 0,
    perUnitCharge: 0,
    requiresConfirmation: true,
    notes: 'Transport charges for tipper/flatbed loads are coordinated directly with your site engineer.',
    isActive: true,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-cement',
    categoryId: 'cat-cement',
    categorySlug: 'cement',
    name: 'Construction Grade Cement',
    slug: 'cement',
    shortDescription: '50 kg bags available in OPC 43, OPC 53, and PPC grades for structural & masonry work.',
    description:
      'Consistent-strength Portland cement suitable for foundations, RCC columns, beams, roof slabs, masonry, and plastering. Stored in dry, weather-protected conditions for fresh supply.',
    specifications: {
      'Pack Weight': '50 kg per bag',
      'Available Grades': 'OPC 43, OPC 53, PPC',
      'Recommended Use': 'RCC, Foundations, Masonry, Plastering',
      'Supply Format': 'Per Bag / Bulk Pallet',
    },
    dimensions: '50 kg Bag',
    measurementUnit: 'bag',
    basePrice: 0,
    stockQuantity: 1000,
    minOrderQty: 10,
    isAvailable: true,
    isFeatured: true,
    images: [
      { id: 'img-cement-1', productId: 'prod-cement', imageUrl: '/images/cement.jpg', altText: 'Stacked Cement Bags', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-cement-ppc', productId: 'prod-cement', name: 'PPC (50 kg Bag)', dimensions: '50 kg', measurementUnit: 'bag', price: 0, stockQuantity: 600, isAvailable: true },
      { id: 'var-cement-opc53', productId: 'prod-cement', name: 'OPC 53 Grade (50 kg Bag)', dimensions: '50 kg', measurementUnit: 'bag', price: 0, stockQuantity: 400, isAvailable: true },
    ],
  },
  {
    id: 'prod-jelly',
    categoryId: 'cat-jelly',
    categorySlug: 'jelly',
    name: 'Jelly (Grey Aggregate)',
    slug: 'jelly-grey-aggregate',
    shortDescription: 'Crushed granite blue metal aggregates graded for concrete mixing and road base.',
    description:
      'Angular, clean-crushed grey granite aggregate ensuring strong interlocking in concrete mixes for slabs, beams, columns, and pathways.',
    specifications: {
      Material: 'Crushed Grey Granite',
      'Sizes Available': '12mm, 20mm, 40mm',
      'Supply Unit': 'Per Unit (100 CFT) / Tonne',
      Application: 'RCC Concrete, Flooring, Sub-base',
    },
    dimensions: '20mm Standard',
    measurementUnit: 'unit',
    basePrice: 0,
    stockQuantity: 250,
    minOrderQty: 1,
    isAvailable: true,
    isFeatured: true,
    images: [
      { id: 'img-jelly-1', productId: 'prod-jelly', imageUrl: '/images/jelly.jpg', altText: '20mm Grey Aggregate Jelly', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-jelly-20-unit', productId: 'prod-jelly', name: '20mm Aggregate (Per Unit)', dimensions: '20mm', measurementUnit: 'unit', price: 0, stockQuantity: 150, isAvailable: true },
      { id: 'var-jelly-12-unit', productId: 'prod-jelly', name: '12mm Aggregate (Per Unit)', dimensions: '12mm', measurementUnit: 'unit', price: 0, stockQuantity: 100, isAvailable: true },
      { id: 'var-jelly-20-tonne', productId: 'prod-jelly', name: '20mm Aggregate (Per Tonne)', dimensions: '20mm', measurementUnit: 'tonne', price: 0, stockQuantity: 200, isAvailable: true },
    ],
  },
  {
    id: 'prod-steel',
    categoryId: 'cat-steel',
    categorySlug: 'steel',
    name: 'TMT Reinforcement Steel',
    slug: 'steel',
    shortDescription: 'Ribbed Fe 500D / Fe 550D TMT steel bars for superior tensile strength and bendability.',
    description:
      'Thermo-Mechanically Treated (TMT) reinforcement bars engineered for concrete bonding, seismic ductility, and corrosion resistance across residential and commercial builds.',
    specifications: {
      Grade: 'Fe 500D / Fe 550D',
      'Standard Length': '12 meters (40 ft)',
      Diameters: '8mm, 10mm, 12mm, 16mm, 20mm',
      'Pricing Unit': 'Per kg / Per tonne',
    },
    dimensions: '8mm – 20mm',
    measurementUnit: 'kg',
    basePrice: 0,
    stockQuantity: 15000,
    minOrderQty: 50,
    isAvailable: true,
    isFeatured: true,
    images: [
      { id: 'img-steel-1', productId: 'prod-steel', imageUrl: '/images/steel.jpg', altText: 'TMT Steel Reinforcement Bars', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-steel-8mm', productId: 'prod-steel', name: '8mm TMT Bar (Per kg)', dimensions: '8mm x 12m', measurementUnit: 'kg', price: 0, stockQuantity: 5000, isAvailable: true },
      { id: 'var-steel-10mm', productId: 'prod-steel', name: '10mm TMT Bar (Per kg)', dimensions: '10mm x 12m', measurementUnit: 'kg', price: 0, stockQuantity: 5000, isAvailable: true },
      { id: 'var-steel-12mm', productId: 'prod-steel', name: '12mm TMT Bar (Per kg)', dimensions: '12mm x 12m', measurementUnit: 'kg', price: 0, stockQuantity: 5000, isAvailable: true },
      { id: 'var-steel-tonne', productId: 'prod-steel', name: 'Bulk Structural Bundle (Per Tonne)', dimensions: 'Mixed / Specified', measurementUnit: 'tonne', price: 0, stockQuantity: 25, isAvailable: true },
    ],
  },
  {
    id: 'prod-solid-blocks',
    categoryId: 'cat-solid-blocks',
    categorySlug: 'solid-blocks',
    name: 'Solid Concrete Blocks',
    slug: 'solid-concrete-blocks',
    shortDescription: 'High-density vibro-compacted solid concrete blocks for load-bearing and partition walls.',
    description:
      'Precision-molded solid concrete blocks manufactured for uniform dimensions, low water absorption, and strong compressive performance in residential, commercial, and boundary walls.',
    specifications: {
      'Block Type': 'Solid Concrete Masonry Unit',
      'Standard Length': '400 mm (16 in)',
      'Standard Height': '200 mm (8 in)',
      Thicknesses: '4 in (100mm), 6 in (150mm), 8 in (200mm)',
    },
    dimensions: '400 x 150 x 200 mm',
    measurementUnit: 'block',
    basePrice: 0,
    stockQuantity: 12000,
    minOrderQty: 50,
    isAvailable: true,
    isFeatured: true,
    images: [
      { id: 'img-solid-1', productId: 'prod-solid-blocks', imageUrl: '/images/solid-blocks.jpg', altText: 'Solid Concrete Blocks', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-solid-4', productId: 'prod-solid-blocks', name: '4 Inch Solid Block (400 x 100 x 200 mm)', dimensions: '400 x 100 x 200 mm', measurementUnit: 'block', price: 0, stockQuantity: 4000, isAvailable: true },
      { id: 'var-solid-6', productId: 'prod-solid-blocks', name: '6 Inch Solid Block (400 x 150 x 200 mm)', dimensions: '400 x 150 x 200 mm', measurementUnit: 'block', price: 0, stockQuantity: 5000, isAvailable: true },
      { id: 'var-solid-8', productId: 'prod-solid-blocks', name: '8 Inch Solid Block (400 x 200 x 200 mm)', dimensions: '400 x 200 x 200 mm', measurementUnit: 'block', price: 0, stockQuantity: 3000, isAvailable: true },
    ],
  },
  {
    id: 'prod-aac-blocks',
    categoryId: 'cat-aac-blocks',
    categorySlug: 'aac-blocks',
    name: 'AAC Blocks (Autoclaved Aerated Concrete)',
    slug: 'aac-blocks',
    shortDescription: 'Lightweight, precision-cut AAC blocks that reduce dead load and improve thermal comfort.',
    description:
      'Eco-friendly, lightweight autoclaved aerated concrete blocks offering faster masonry construction, lower mortar consumption, thermal insulation, and acoustic dampening.',
    specifications: {
      'Standard Face': '600 mm x 200 mm',
      Thicknesses: '100mm (4"), 150mm (6"), 200mm (8")',
      'Key Benefit': 'Lightweight & Thermally Insulating',
      Unit: 'Per Block',
    },
    dimensions: '600 x 150 x 200 mm',
    measurementUnit: 'block',
    basePrice: 0,
    stockQuantity: 8000,
    minOrderQty: 50,
    isAvailable: true,
    isFeatured: true,
    images: [
      { id: 'img-aac-1', productId: 'prod-aac-blocks', imageUrl: '/images/aac-blocks.jpg', altText: 'AAC Lightweight Blocks', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-aac-4', productId: 'prod-aac-blocks', name: '4 Inch AAC Block (600 x 100 x 200 mm)', dimensions: '600 x 100 x 200 mm', measurementUnit: 'block', price: 0, stockQuantity: 3000, isAvailable: true },
      { id: 'var-aac-6', productId: 'prod-aac-blocks', name: '6 Inch AAC Block (600 x 150 x 200 mm)', dimensions: '600 x 150 x 200 mm', measurementUnit: 'block', price: 0, stockQuantity: 3000, isAvailable: true },
      { id: 'var-aac-8', productId: 'prod-aac-blocks', name: '8 Inch AAC Block (600 x 200 x 200 mm)', dimensions: '600 x 200 x 200 mm', measurementUnit: 'block', price: 0, stockQuantity: 2000, isAvailable: true },
    ],
  },
  {
    id: 'prod-m-sand',
    categoryId: 'cat-m-sand',
    categorySlug: 'm-sand',
    name: 'M Sand (Manufactured Sand)',
    slug: 'm-sand',
    shortDescription: 'Washed, cubical-grain manufactured sand for high-strength concrete and block masonry.',
    description:
      'Silt-free, consistently graded M-Sand produced from hard granite rock, offering superior concrete workability and compressive strength compared to unwashed sand.',
    specifications: {
      Grade: 'Concrete & Masonry Grade',
      'Grain Shape': 'Cubical, Well-Graded',
      'Supply Unit': 'Per Unit (100 CFT)',
      'Recommended Use': 'RCC Concrete, Block Work, Flooring',
    },
    dimensions: '0 – 4.75 mm',
    measurementUnit: 'unit',
    basePrice: 0,
    stockQuantity: 300,
    minOrderQty: 1,
    isAvailable: true,
    isFeatured: true,
    images: [
      { id: 'img-msand-1', productId: 'prod-m-sand', imageUrl: '/images/m-sand.jpg', altText: 'Washed M Sand', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-msand-unit', productId: 'prod-m-sand', name: 'Per Unit (100 CFT)', dimensions: '100 CFT', measurementUnit: 'unit', price: 0, stockQuantity: 300, isAvailable: true },
      { id: 'var-msand-tonne', productId: 'prod-m-sand', name: 'Per Tonne', dimensions: '1000 kg', measurementUnit: 'tonne', price: 0, stockQuantity: 500, isAvailable: true },
    ],
  },
  {
    id: 'prod-b-sand',
    categoryId: 'cat-b-sand',
    categorySlug: 'b-sand',
    name: 'B Sand (Plastering Sand)',
    slug: 'b-sand',
    shortDescription: 'Ultra-fine washed plastering sand for smooth interior and exterior wall finishes.',
    description:
      'Fine-sieved, clean plastering sand (B-Sand / P-Sand) designed to minimize rebound loss, reduce cracks, and deliver smooth wall surfaces.',
    specifications: {
      Grade: 'Fine Plastering Grade',
      'Particle Size': '0 – 2.36 mm',
      'Supply Unit': 'Per Unit (100 CFT)',
      'Recommended Use': 'Internal & External Plastering',
    },
    dimensions: '0 – 2.36 mm',
    measurementUnit: 'unit',
    basePrice: 0,
    stockQuantity: 250,
    minOrderQty: 1,
    isAvailable: true,
    isFeatured: false,
    images: [
      { id: 'img-bsand-1', productId: 'prod-b-sand', imageUrl: '/images/b-sand.jpg', altText: 'Fine B Sand Plastering Sand', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-bsand-unit', productId: 'prod-b-sand', name: 'Per Unit (100 CFT)', dimensions: '100 CFT', measurementUnit: 'unit', price: 0, stockQuantity: 250, isAvailable: true },
    ],
  },
  {
    id: 'prod-compound-slabs',
    categoryId: 'cat-compound-slabs',
    categorySlug: 'compound-wall-slabs',
    name: 'Precast Compound Wall Slabs',
    slug: 'compound-wall-slabs',
    shortDescription: 'Ready-to-install precast concrete compound wall panels and grooved posts.',
    description:
      'Durable, steel-reinforced precast concrete compound wall slabs engineered for fast perimeter fencing of plots, farms, warehouses, and residential layouts.',
    specifications: {
      'Panel Type': 'Precast Reinforced Concrete Slab',
      'Standard Panel': '6 ft x 1 ft x 2 in (or 7 ft)',
      Installation: 'Rapid Post & Panel System',
      Unit: 'Per Slab',
    },
    dimensions: '6 ft x 1 ft x 50 mm',
    measurementUnit: 'slab',
    basePrice: 0,
    stockQuantity: 2000,
    minOrderQty: 10,
    isAvailable: true,
    isFeatured: false,
    images: [
      { id: 'img-slab-1', productId: 'prod-compound-slabs', imageUrl: '/images/compound-slabs.jpg', altText: 'Precast Compound Wall Slabs', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-slab-6ft', productId: 'prod-compound-slabs', name: '6 ft x 1 ft Precast Slab', dimensions: '6 ft x 1 ft x 50 mm', measurementUnit: 'slab', price: 0, stockQuantity: 1200, isAvailable: true },
      { id: 'var-slab-7ft', productId: 'prod-compound-slabs', name: '7 ft x 1 ft Precast Slab', dimensions: '7 ft x 1 ft x 50 mm', measurementUnit: 'slab', price: 0, stockQuantity: 800, isAvailable: true },
      { id: 'var-pillar-8ft', productId: 'prod-compound-slabs', name: 'Grooved RCC Pillar Post (8 ft)', dimensions: '8 ft x 6 in x 6 in', measurementUnit: 'post', price: 0, stockQuantity: 400, isAvailable: true },
    ],
  },
  {
    id: 'prod-rcc-rings',
    categoryId: 'cat-rcc-rings',
    categorySlug: 'rcc-rings',
    name: 'RCC Rings (Reinforced Concrete Rings)',
    slug: 'rcc-rings',
    shortDescription: 'Heavy-duty precast RCC rings for open wells, septic tanks, soak pits, and drainage.',
    description:
      'Steel-reinforced cylindrical concrete rings manufactured in multiple diameters for underground water storage, rainwater harvesting pits, septic chambers, and civic drainage.',
    specifications: {
      Construction: 'Reinforced Cement Concrete',
      'Ring Height': '1 ft (300 mm) standard',
      Diameters: '2 ft, 3 ft, 4 ft, 5 ft',
      Unit: 'Per Ring',
    },
    dimensions: '3 ft Dia x 1 ft Height',
    measurementUnit: 'ring',
    basePrice: 0,
    stockQuantity: 500,
    minOrderQty: 2,
    isAvailable: true,
    isFeatured: false,
    images: [
      { id: 'img-rcc-1', productId: 'prod-rcc-rings', imageUrl: '/images/rcc-rings.jpg', altText: 'Precast RCC Rings', sortOrder: 1 },
    ],
    variants: [
      { id: 'var-rcc-2ft', productId: 'prod-rcc-rings', name: '2 ft Diameter RCC Ring', dimensions: '2 ft Dia x 1 ft H', measurementUnit: 'ring', price: 0, stockQuantity: 150, isAvailable: true },
      { id: 'var-rcc-3ft', productId: 'prod-rcc-rings', name: '3 ft Diameter RCC Ring', dimensions: '3 ft Dia x 1 ft H', measurementUnit: 'ring', price: 0, stockQuantity: 150, isAvailable: true },
      { id: 'var-rcc-4ft', productId: 'prod-rcc-rings', name: '4 ft Diameter RCC Ring', dimensions: '4 ft Dia x 1 ft H', measurementUnit: 'ring', price: 0, stockQuantity: 120, isAvailable: true },
      { id: 'var-rcc-5ft', productId: 'prod-rcc-rings', name: '5 ft Diameter RCC Ring', dimensions: '5 ft Dia x 1 ft H', measurementUnit: 'ring', price: 0, stockQuantity: 80, isAvailable: true },
    ],
  },
];
