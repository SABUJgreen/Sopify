const brand = {
  name: "Lumen Skin Lab",
  tagline: "Clinical-grade glow for sensitive skin.",
  voice: "minimal, premium, calming",
  palette: {
    primary: "#F4F1EC",
    secondary: "#1E2A2A",
    accent: "#E1A95F"
  },
  fonts: {
    heading: "Playfair Display",
    body: "DM Sans"
  }
};

const collections = [
  {
    title: "Cleanse",
    handle: "cleanse",
    description: "Gentle, pH-balanced cleansers that protect your barrier.",
    image: "/images/collection-cleanse.svg"
  },
  {
    title: "Treat",
    handle: "treat",
    description: "Targeted serums to brighten, smooth, and calm.",
    image: "/images/collection-treat.svg"
  },
  {
    title: "Moisturize",
    handle: "moisturize",
    description: "Barrier-first hydration for day and night.",
    image: "/images/collection-moisturize.svg"
  },
  {
    title: "Sets",
    handle: "sets",
    description: "Curated routines for effortless results.",
    image: "/images/collection-sets.svg"
  }
];

const products = [
  {
    title: "Calm Barrier Cream",
    handle: "calm-barrier-cream",
    vendor: "Lumen Skin Lab",
    productType: "Moisturizer",
    tags: ["barrier", "ceramides", "dry-skin"],
    collections: ["moisturize"],
    price: 42,
    compareAtPrice: 54,
    sku: "LSL-CBC-50",
    inventory: 120,
    variants: [
      { name: "Size", value: "50ml" }
    ],
    shippingSnippet: "Ships in 24–48 hours · Delivery 4–7 days",
    seo: {
      title: "Calm Barrier Cream | Lumen Skin Lab",
      description: "Rebuild your moisture barrier with ceramides, oats, and squalane for all-day comfort."
    },
    images: ["/images/product-cream-1.svg", "/images/product-cream-2.svg"],
    description: {
      benefits: [
        "Restores barrier resilience in 7 days",
        "Instantly calms redness and tightness",
        "Non-greasy, makeup-friendly finish"
      ],
      features: [
        "Ceramide complex + colloidal oats",
        "Fragrance-free and dermatologist tested",
        "Suitable for sensitive skin"
      ]
    }
  },
  {
    title: "Vitamin C Clarity Serum",
    handle: "vitamin-c-clarity-serum",
    vendor: "Lumen Skin Lab",
    productType: "Serum",
    tags: ["brightening", "vitamin-c", "dark-spots"],
    collections: ["treat"],
    price: 58,
    compareAtPrice: 72,
    sku: "LSL-VCC-30",
    inventory: 80,
    variants: [
      { name: "Size", value: "30ml" }
    ],
    shippingSnippet: "Ships in 24–48 hours · Delivery 4–7 days",
    seo: {
      title: "Vitamin C Clarity Serum | Lumen Skin Lab",
      description: "Stabilized Vitamin C to brighten uneven tone and boost radiance without irritation."
    },
    images: ["/images/product-serum-1.svg", "/images/product-serum-2.svg"],
    description: {
      benefits: [
        "Visible glow in 14 days",
        "Targets dark spots and dullness",
        "Lightweight, fast-absorbing"
      ],
      features: [
        "10% stable Vitamin C + niacinamide",
        "Airless pump for freshness",
        "No essential oils"
      ]
    }
  },
  {
    title: "Blue Tansy Cloud Cleanser",
    handle: "blue-tansy-cloud-cleanser",
    vendor: "Lumen Skin Lab",
    productType: "Cleanser",
    tags: ["cleanser", "sensitive", "calming"],
    collections: ["cleanse"],
    price: 34,
    compareAtPrice: 44,
    sku: "LSL-BTC-120",
    inventory: 140,
    variants: [
      { name: "Size", value: "120ml" }
    ],
    shippingSnippet: "Ships in 24–48 hours · Delivery 4–7 days",
    seo: {
      title: "Blue Tansy Cloud Cleanser | Lumen Skin Lab",
      description: "A cushiony gel-cream cleanser that removes SPF and makeup without stripping."
    },
    images: ["/images/product-cleanser-1.svg", "/images/product-cleanser-2.svg"],
    description: {
      benefits: [
        "Removes sunscreen and daily buildup",
        "Leaves skin soft, not tight",
        "Soothes reactive skin"
      ],
      features: [
        "Blue tansy + chamomile",
        "pH 5.5 to protect barrier",
        "Non-foaming creamy texture"
      ]
    }
  },
  {
    title: "Overnight Repair Oil",
    handle: "overnight-repair-oil",
    vendor: "Lumen Skin Lab",
    productType: "Face Oil",
    tags: ["repair", "night", "glow"],
    collections: ["treat", "moisturize"],
    price: 48,
    compareAtPrice: 60,
    sku: "LSL-ORO-30",
    inventory: 70,
    variants: [
      { name: "Size", value: "30ml" }
    ],
    shippingSnippet: "Ships in 24–48 hours · Delivery 4–7 days",
    seo: {
      title: "Overnight Repair Oil | Lumen Skin Lab",
      description: "A cushiony night oil to seal hydration and wake up to a calmer, brighter complexion."
    },
    images: ["/images/product-oil-1.svg", "/images/product-oil-2.svg"],
    description: {
      benefits: [
        "Locks in moisture overnight",
        "Softens fine texture",
        "Boosts next-day glow"
      ],
      features: [
        "Squalane + jojoba + marula",
        "Lightweight, non-comedogenic",
        "Silky finish"
      ]
    }
  }
];

const testimonials = [
  {
    name: "Maya T.",
    location: "Austin, TX",
    quote: "My redness calmed down within a week. The cream is everything.",
    rating: 5
  },
  {
    name: "Jordan P.",
    location: "Brooklyn, NY",
    quote: "The vitamin C serum finally brightened my dark spots without stinging.",
    rating: 5
  },
  {
    name: "Leena K.",
    location: "Seattle, WA",
    quote: "Soft, hydrated skin every morning. The oil feels luxe but light.",
    rating: 4
  }
];

const trustBadges = [
  "Dermatologist Tested",
  "Fragrance-Free",
  "Cruelty-Free",
  "Free Shipping $65+",
  "30-Day Returns"
];

const policies = {
  shipping: "Orders ship within 24–48 hours. Standard delivery takes 4–7 business days. Free shipping on orders over $65.",
  returns: "We accept returns within 30 days of delivery on gently used items. Email support for a prepaid label.",
  privacy: "We never sell your data. Your information is used only to fulfill orders and improve your experience.",
  terms: "All purchases are subject to availability. By ordering, you agree to our shipping and returns policies."
};

const faqs = [
  {
    q: "Is Lumen Skin Lab safe for sensitive skin?",
    a: "Yes. All formulas are fragrance-free and dermatologist tested for sensitive skin."
  },
  {
    q: "How fast will I see results?",
    a: "Most customers notice calmer, brighter skin in 7–14 days with consistent use."
  },
  {
    q: "Do you offer subscriptions?",
    a: "Yes. Save 10% on auto-ship options at checkout."
  }
];

const discounts = [
  { code: "GLOW10", type: "percent", value: 10, description: "10% off your first order" },
  { code: "FREESHIP", type: "shipping", value: 0, description: "Free standard shipping" },
  { code: "SET15", type: "fixed", value: 15, description: "$15 off orders over $100" }
];

module.exports = {
  brand,
  collections,
  products,
  testimonials,
  trustBadges,
  policies,
  faqs,
  discounts
};
