export const products = [
  {
    id: "elec-1",
    name: "AeroSound Max Wireless Headphones",
    category: "Electronics",
    brand: "AeroSound",
    price: 299,
    rating: 4.8,
    discount: 15,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Experience premium active noise cancelling sound. Designed with soft bamboo-derived mesh earcups (perfect for spring workouts) and powered by a dual-chip processor.",
    colors: [
      { name: "Space Black", hex: "#1c1c1e" },
      { name: "Silver Metal", hex: "#e5e5ea" }
    ],
    sizes: ["Standard", "Pro Fit"],
    specs: {
      "Driver Size": "40mm Dynamic",
      "Battery Life": "40 Hours (ANC On)",
      "Connectivity": "Bluetooth 5.2"
    },
    reviews: [
      { id: 1, name: "Marcus V.", rating: 5, comment: "Absolutely incredible sound stage and noise isolation!", date: "2026-05-15" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping", "15% Save Code"]
  },
  {
    id: "elec-2",
    name: "Spherical OLED Smartwatch Pro",
    category: "Electronics",
    brand: "Spherical",
    price: 349,
    rating: 4.6,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80"
    ],
    description: "The ultimate health and activity tracker. Features a breathtaking 1.4-inch circular OLED always-on display, precise GPS tracking, and blood oxygen detection.",
    colors: [
      { name: "Stellar Black", hex: "#0f0f10" },
      { name: "Sunset Gold", hex: "#dfb87c" }
    ],
    sizes: ["40mm", "44mm"],
    specs: {
      "Display": "1.4-inch Always-on OLED",
      "Water Resistance": "50m (5ATM)",
      "Sensors": "Heart Rate, ECG, SpO2"
    },
    reviews: [
      { id: 1, name: "Daniel K.", rating: 5, comment: "Beautiful styling and the screen is sharp.", date: "2026-04-20" }
    ],
    isNew: false,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping", "10% Save Code"]
  },
  {
    id: "elec-3",
    name: "Horizon Mechanical Keyboard",
    category: "Electronics",
    brand: "Horizon",
    price: 159,
    rating: 4.7,
    discount: 0,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80"
    ],
    description: "A compact 75% mechanical keyboard designed for purists. Featuring hot-swappable linear yellow switches and customizable South-Facing RGB lighting.",
    colors: [
      { name: "Carbon Grey", hex: "#2b2b2b" },
      { name: "Arctic White", hex: "#f0f2f5" }
    ],
    sizes: ["Tactile Switches", "Linear Switches"],
    specs: {
      "Layout": "75% ANSI Layout",
      "Switches": "Linear Custom",
      "Battery": "4000mAh wireless"
    },
    reviews: [
      { id: 1, name: "Alex P.", rating: 5, comment: "The sound signature is creamy!", date: "2026-06-12" }
    ],
    isNew: true,
    isFeatured: false,
    isSpringCollection: true,
    offers: ["Free Shipping"]
  },
  {
    id: "elec-4",
    name: "Aura Smart Mist Diffuser",
    category: "Electronics",
    brand: "Aura",
    price: 79,
    rating: 4.6,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519183071298-a2962feb14f4?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Fill your living space with the fresh scents of spring. Features ultra-silent misting, scheduling, and smart ambient light syncing.",
    colors: [
      { name: "Nordic Wood", hex: "#d7ccc8" },
      { name: "Frost White", hex: "#fafafa" }
    ],
    sizes: ["300ml", "500ml"],
    specs: {
      "Misting Tech": "Ultrasonic (2.4MHz)",
      "Area Coverage": "Up to 300 sq ft",
      "Smart Integrations": "Alexa & Google Assistant"
    },
    reviews: [
      { id: 1, name: "Lucas M.", rating: 5, comment: "Perfect for lavender spring diffusions.", date: "2026-05-10" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["10% Save Code"]
  },
  {
    id: "fash-1",
    name: "Classic Nomadic Trench Coat",
    category: "Fashion",
    brand: "NomadStyle",
    price: 189,
    rating: 4.5,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Crafted from double-weave water-resistant organic cotton. This coat is lightweight and breathable, ideal for breezy spring walks.",
    colors: [
      { name: "Khaki Sand", hex: "#c2b280" },
      { name: "Obsidian", hex: "#1c1c1e" }
    ],
    sizes: ["S", "M", "L", "XL"],
    specs: {
      "Material": "85% Organic Cotton",
      "Waterproofing": "DWR coating",
      "Fit": "Tailored Relaxed"
    },
    reviews: [
      { id: 1, name: "Chloe S.", rating: 5, comment: "Exceptional quality. Fabric has a premium weight.", date: "2026-03-30" }
    ],
    isNew: false,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping", "20% Save Code"]
  },
  {
    id: "fash-2",
    name: "Minimalist Luxe Cotton Hoodie",
    category: "Fashion",
    brand: "BreezeApparel",
    price: 89,
    rating: 4.9,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Heavyweight French Terry hoodie. Features pastel-focused colors perfect for spring aesthetics. enginereed drops shoulders.",
    colors: [
      { name: "Warm Taupe", hex: "#b3a596" },
      { name: "Off White", hex: "#f5f5f7" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    specs: {
      "Fabric Weight": "450 GSM French Terry",
      "Composition": "100% Cotton"
    },
    reviews: [
      { id: 1, name: "Jordan M.", rating: 5, comment: "This is the thickest, softest hoodie I own.", date: "2026-06-01" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["10% Save Code"]
  },
  {
    id: "fash-3",
    name: "Monochrome Linen Summer Shirt",
    category: "Fashion",
    brand: "BreezeApparel",
    price: 69,
    rating: 4.3,
    discount: 0,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Flax linen shirt. Pre-washed for extreme softness. A perfect staple for sunny spring days.",
    colors: [
      { name: "White Flax", hex: "#ffffff" },
      { name: "Sky Blue", hex: "#a4c2e6" }
    ],
    sizes: ["S", "M", "L", "XL"],
    specs: {
      "Material": "100% Linen",
      "Weave": "Lightweight Slub"
    },
    reviews: [
      { id: 1, name: "Antonio B.", rating: 4, comment: "Extremely breathable shirt.", date: "2026-06-15" }
    ],
    isNew: false,
    isFeatured: false,
    isSpringCollection: true,
    offers: ["Buy 1 Get 1"]
  },
  {
    id: "fash-4",
    name: "Pastel Knit Spring Cardigan",
    category: "Fashion",
    brand: "NomadStyle",
    price: 95,
    rating: 4.8,
    discount: 15,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Soft, organic cotton cardigan. Pastel lavender tones add a gentle warmth, perfect for spring layering.",
    colors: [
      { name: "Sage Green", hex: "#a8bbae" },
      { name: "Lilac Lavender", hex: "#d1c4e9" }
    ],
    sizes: ["S", "M", "L"],
    specs: {
      "Material": "100% Organic Cotton",
      "Knit style": "Ribbed Textured"
    },
    reviews: [
      { id: 1, name: "Eleanor T.", rating: 5, comment: "The colors are absolutely beautiful!", date: "2026-05-02" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["15% Save Code", "BOGO"]
  },
  {
    id: "fash-5",
    name: "Chiffon Floral Day Dress",
    category: "Fashion",
    brand: "NomadStyle",
    price: 115,
    rating: 4.7,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Flowy, lightweight day dress featuring custom spring-blossom floral patterns and a comfortable belted waist.",
    colors: [
      { name: "Daisy White", hex: "#ffffff" },
      { name: "Blossom Pink", hex: "#f8bbd0" }
    ],
    sizes: ["XS", "S", "M", "L"],
    specs: {
      "Fabric": "Recycled Crepe Chiffon",
      "Lining": "Breathable Silk Cotton"
    },
    reviews: [
      { id: 1, name: "Sofia D.", rating: 5, comment: "Light, flowy, and makes me feel like spring has fully arrived.", date: "2026-04-14" }
    ],
    isNew: true,
    isFeatured: false,
    isSpringCollection: true,
    offers: ["20% Save Code"]
  },
  {
    id: "furn-1",
    name: "Scandi Lounge Armchair",
    category: "Furniture",
    brand: "ScandiHome",
    price: 499,
    rating: 4.9,
    discount: 25,
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Walnut veneer shells with aniline leather upholstery. A classic reading chair to lounge in on warm spring afternoons.",
    colors: [
      { name: "Walnut & Black", hex: "#5c4033" },
      { name: "Oak & White", hex: "#dfd5c6" }
    ],
    sizes: ["Classic Comfort", "Grande"],
    specs: {
      "Frame": "Molded Walnut",
      "Upholstery": "Aniline Leather"
    },
    reviews: [
      { id: 1, name: "Benjamin G.", rating: 5, comment: "An iconic piece, insanely comfortable.", date: "2026-05-28" }
    ],
    isNew: false,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping", "20% Save Code"]
  },
  {
    id: "furn-2",
    name: "Minimalist Floating Desk Lamp",
    category: "Furniture",
    brand: "ScandiHome",
    price: 129,
    rating: 4.4,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Suspended LED table lamp using tension physics to float, adding clean Scandinavian minimalist vibes to your spring workspace.",
    colors: [
      { name: "Anodized Black", hex: "#1e1e1f" },
      { name: "Raw Brass", hex: "#bfa363" }
    ],
    sizes: ["One Size"],
    specs: {
      "Light Source": "12W LED Strip",
      "Dimmable": "Touch Slider"
    },
    reviews: [
      { id: 1, name: "Toby H.", rating: 4, comment: "Floating illusion looks fantastic.", date: "2026-04-12" }
    ],
    isNew: true,
    isFeatured: false,
    isSpringCollection: true,
    offers: ["10% Save Code"]
  },
  {
    id: "furn-3",
    name: "Modernist Oak Side Table",
    category: "Furniture",
    brand: "ScandiHome",
    price: 179,
    rating: 4.7,
    discount: 0,
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1532372320978-9b4d7a92b24d?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Solid oak table with hand-rubbed finish. Light, warm tones brighten up the room for spring cleaning updates.",
    colors: [
      { name: "Natural Oak", hex: "#ded2bf" },
      { name: "Smoked Oak", hex: "#7a6a58" }
    ],
    sizes: ["Small (40cm)", "Large (50cm)"],
    specs: {
      "Material": "Solid White Oak",
      "Finish": "Matte oil finish"
    },
    reviews: [
      { id: 1, name: "Mia V.", rating: 5, comment: "Incredibly sturdy bedside table.", date: "2026-06-03" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping"]
  },
  {
    id: "furn-4",
    name: "Spring Woven Rattan Chair",
    category: "Furniture",
    brand: "ScandiHome",
    price: 249,
    rating: 4.7,
    discount: 15,
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Beautifully woven natural rattan armchair on slender metal frames. Perfect for sunrooms or terraces during spring mornings.",
    colors: [
      { name: "Natural Cane", hex: "#dfb076" }
    ],
    sizes: ["Standard"],
    specs: {
      "Weave": "Handmade Rattan Cane",
      "Frames": "Powder-coated Carbon Steel"
    },
    reviews: [
      { id: 1, name: "Fiona S.", rating: 5, comment: "Adds a lovely breezy look to my sunroom.", date: "2026-05-11" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping", "15% Save Code"]
  },
  {
    id: "shoe-1",
    name: "HyperSonic Running Trainers",
    category: "Shoes",
    brand: "ApexFootwear",
    price: 149,
    rating: 4.7,
    discount: 15,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Built for propulsive, high-performance running. Lightweight upper ensures cool breeze ventilation in the warming weather.",
    colors: [
      { name: "Velocity Red", hex: "#e60000" },
      { name: "Volt Green", hex: "#adff2f" }
    ],
    sizes: ["8", "9", "10", "11"],
    specs: {
      "Drop": "8mm drop",
      "Plate": "Full-length Carbon Fiber"
    },
    reviews: [
      { id: 1, name: "Ryan F.", rating: 5, comment: "Incredible carbon spring bounce!", date: "2026-05-20" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["15% Save Code"]
  },
  {
    id: "shoe-2",
    name: "Chelsea Leather Boots",
    category: "Shoes",
    brand: "ApexFootwear",
    price: 220,
    rating: 4.8,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Italian calfskin leather boots. Waterproof welted Commando rubber soles to handle spring rain showers.",
    colors: [
      { name: "Chester Brown", hex: "#5a3a22" },
      { name: "Classic Noir", hex: "#151515" }
    ],
    sizes: ["8", "9", "10", "11"],
    specs: {
      "Leather": "Italian Calfskin",
      "Sole": "Vibram Commando Rubber"
    },
    reviews: [
      { id: 1, name: "David T.", rating: 5, comment: "Tough break-in but absolutely beautiful.", date: "2026-02-14" }
    ],
    isNew: false,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping", "10% Save Code"]
  },
  {
    id: "shoe-3",
    name: "Apex Platform Sneakers",
    category: "Shoes",
    brand: "ApexFootwear",
    price: 110,
    rating: 4.5,
    discount: 0,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Platform panel sneakers blending pastel highlights. Pairs perfectly with spring casual wear.",
    colors: [
      { name: "Neo Pastel", hex: "#e2d2e6" },
      { name: "Monochrome Grey", hex: "#a1a1a6" }
    ],
    sizes: ["6", "7", "8", "9"],
    specs: {
      "Midsole": "Lightweight EVA platform",
      "Heel Height": "4.5cm platform"
    },
    reviews: [
      { id: 1, name: "Sophie J.", rating: 4, comment: "Love the pastel color palette.", date: "2026-05-18" }
    ],
    isNew: true,
    isFeatured: false,
    isSpringCollection: true,
    offers: ["Buy 1 Get 1"]
  },
  {
    id: "shoe-4",
    name: "Breeze Woven Spring Loafers",
    category: "Shoes",
    brand: "ApexFootwear",
    price: 125,
    rating: 4.6,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Hand-woven lightweight suede loafers featuring a collapsible heel. Slip-on design crafted for spring travel ease.",
    colors: [
      { name: "Sand Suede", hex: "#d7ccc8" },
      { name: "Dusty Blue", hex: "#b0bec5" }
    ],
    sizes: ["7", "8", "9", "10", "11"],
    specs: {
      "Upper": "Handwoven Italian Suede",
      "Heel": "Collapsible leather",
      "Outsole": "Flexible rubber nodes"
    },
    reviews: [
      { id: 1, name: "Arthur C.", rating: 5, comment: "Feels like walking on clouds.", date: "2026-05-09" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["10% Save Code", "BOGO"]
  },
  {
    id: "beau-1",
    name: "Revitalizing Squalane Serum",
    category: "Beauty",
    brand: "FloraBeauty",
    price: 49,
    rating: 4.8,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1608248597481-496100c80836?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Sugarcane-derived facial squalane serum. Locks in moisture to soothe wind-chapped skin during seasonal spring transitions.",
    colors: [
      { name: "Clear Dropper", hex: "#ffffff" }
    ],
    sizes: ["30ml", "50ml"],
    specs: {
      "Ingredient": "100% Plant Squalane",
      "Cruelty Status": "Vegan Certified"
    },
    reviews: [
      { id: 1, name: "Julia K.", rating: 5, comment: "My skin feels so plump!", date: "2026-06-10" }
    ],
    isNew: false,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["20% Save Code"]
  },
  {
    id: "beau-2",
    name: "Organic Hydrating Lip Balm",
    category: "Beauty",
    brand: "FloraBeauty",
    price: 12,
    rating: 4.6,
    discount: 0,
    images: [
      "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Mint and citrus oils infused with organic beeswax. Protects lips from cool morning spring breezes.",
    colors: [
      { name: "Mint Citrus", hex: "#e2ebd3" }
    ],
    sizes: ["Single Pack", "Trio Pack"],
    specs: {
      "Base": "Shea Butter & Coconut Oil",
      "Fragrance": "Organic Peppermint"
    },
    reviews: [
      { id: 1, name: "Emma F.", rating: 5, comment: "Absolutely heals dry lips.", date: "2026-05-14" }
    ],
    isNew: true,
    isFeatured: false,
    isSpringCollection: true,
    offers: ["Buy 1 Get 1"]
  },
  {
    id: "beau-3",
    name: "French Green Clay Purifying Mask",
    category: "Beauty",
    brand: "FloraBeauty",
    price: 32,
    rating: 4.4,
    discount: 15,
    images: [
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1590156546746-c2225301a01c?w=800&auto=format&fit=crop&q=80"
    ],
    description: " Green Illite clay draws out winter impurities, renewing dry pores to welcome fresh spring radiance.",
    colors: [
      { name: "Forest Clay", hex: "#7a8b7b" }
    ],
    sizes: ["100g"],
    specs: {
      "Base Clay": "Green green Green green зеленый Illite",
      "Origin": "Brittany, France"
    },
    reviews: [
      { id: 1, name: "Chris L.", rating: 4, comment: "Pores look smaller already.", date: "2026-03-22" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["15% Save Code"]
  },
  {
    id: "acc-1",
    name: "Titanium Aviator Sunglasses",
    category: "Accessories",
    brand: "VachettaLux",
    price: 180,
    rating: 4.8,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Beta-titanium frame weighing 14g. Outfitted with polarized UV400 G15 lenses to shield your eyes from bright spring sunlight.",
    colors: [
      { name: "Gunmetal & Grey", hex: "#4b4b4d" },
      { name: "Gold & Dark Green", hex: "#8d794e" }
    ],
    sizes: ["Standard", "Wide"],
    specs: {
      "Frame": "Pure Beta-Titanium",
      "UV Defence": "100% UV400 Protection"
    },
    reviews: [
      { id: 1, name: "Nathan S.", rating: 5, comment: "Unbelievably light aviators.", date: "2026-06-11" }
    ],
    isNew: false,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Free Shipping", "10% Save Code"]
  },
  {
    id: "acc-2",
    name: "Vachetta Leather Zip Wallet",
    category: "Accessories",
    brand: "VachettaLux",
    price: 95,
    rating: 4.7,
    discount: 0,
    images: [
      "https://images.unsplash.com/photo-1627124718414-03a2588c499b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Italian Vachetta leather wallet. Develops a warm golden-honey sun-baked patina across spring adventures.",
    colors: [
      { name: "Cognac Tan", hex: "#a0522d" },
      { name: "Matte Black", hex: "#1c1c1e" }
    ],
    sizes: ["One Size"],
    specs: {
      "Leather": "Vachetta (Tuscany, Italy)",
      "Zip": "YKK Excella Brass"
    },
    reviews: [
      { id: 1, name: "John D.", rating: 5, comment: "Stunning leather wallet.", date: "2026-05-04" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["Buy 1 Get 1"]
  },
  {
    id: "acc-3",
    name: "Classic Chronograph Watch",
    category: "Accessories",
    brand: "VachettaLux",
    price: 249,
    rating: 4.6,
    discount: 15,
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Japanese quartz watch featuring Horween leather straps. A classic design that complements lightweight spring jackets.",
    colors: [
      { name: "Silver & Tan", hex: "#bcaaa4" }
    ],
    sizes: ["40mm"],
    specs: {
      "Movement": "Japanese Miyota Quartz",
      "Crystal": "Sapphire Crystal"
    },
    reviews: [
      { id: 1, name: "Ethan W.", rating: 4, comment: "Very clean chronograph look.", date: "2026-04-09" }
    ],
    isNew: false,
    isFeatured: false,
    isSpringCollection: true,
    offers: ["Free Shipping", "15% Save Code"]
  },
  {
    id: "acc-4",
    name: "Water-Resistant Commuter Backpack",
    category: "Accessories",
    brand: "NomadStyle",
    price: 135,
    rating: 4.8,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80"
    ],
    description: "1000D Ballistic Cordura backpack with suspended fleece laptop sleeve. Designed to endure humid spring morning commutes.",
    colors: [
      { name: "Urban Grey", hex: "#708090" },
      { name: "Obsidian Black", hex: "#111111" }
    ],
    sizes: ["20L", "24L"],
    specs: {
      "Fabric": "1000D Cordura Nylon",
      "Laptop Slot": "Fleece Lined 16 inch"
    },
    reviews: [
      { id: 1, name: "Nico T.", rating: 5, comment: "Waterproofing works perfectly.", date: "2026-06-14" }
    ],
    isNew: true,
    isFeatured: true,
    isSpringCollection: true,
    offers: ["10% Save Code"]
  }
];
