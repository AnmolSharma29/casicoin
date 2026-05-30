// Central place for brand info & content so it stays consistent everywhere.

export const SITE = {
  name: "Casicoin",
  tagline: "Track Every Coin.",
  phone: "+91 8447659473",
  phoneHref: "tel:+918447659473",
  email: "contact@casicoin.in",
  emailHref: "mailto:contact@casicoin.in",
  instagram: "https://instagram.com/casi.coin",
  instagramHandle: "@casi.coin",
  logo: "/casicoin-logo.png",
};

// Verified, free-to-use imagery (Unsplash CDN).
export const IMAGES = {
  cryptoCoins:
    "https://images.unsplash.com/photo-1640661200974-9bd484654d4c?w=1400&q=80&auto=format&fit=crop",
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/features" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

export const STATS = [
  { value: "₹4.2B+", label: "Expenses tracked" },
  { value: "180K+", label: "Active wallets" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "Avg. rating" },
];

export const FEATURES = [
  {
    icon: "Wallet",
    title: "Smart Wallets",
    desc: "Group spending into wallets for cash, cards, and crypto. Balances update the second a coin moves.",
  },
  {
    icon: "PieChart",
    title: "Auto Categories",
    desc: "Every transaction is sorted automatically — food, travel, bills — so your breakdown is always live.",
  },
  {
    icon: "Target",
    title: "Budget Goals",
    desc: "Set monthly caps per category and get a nudge before you overspend, not after.",
  },
  {
    icon: "TrendingUp",
    title: "Insight Engine",
    desc: "Trend lines, burn rate, and forecasts reveal exactly where your money flows each month.",
  },
  {
    icon: "Repeat",
    title: "Recurring Radar",
    desc: "Subscriptions and EMIs are detected and flagged so silent drains never sneak up on you.",
  },
  {
    icon: "ShieldCheck",
    title: "Vault Security",
    desc: "Bank-grade AES-256 encryption with biometric unlock keeps your ledger sealed and private.",
  },
  {
    icon: "Bell",
    title: "Live Alerts",
    desc: "Instant pings the moment a large transaction lands or a budget tips into the red zone.",
  },
  {
    icon: "Download",
    title: "Export Anywhere",
    desc: "One-tap export to CSV, PDF, or your accountant. Your data, always yours to take.",
  },
  {
    icon: "Sparkles",
    title: "Casi Assistant",
    desc: "Ask plain questions like “How much on coffee this month?” and get an instant answer.",
  },
];

export const STEPS = [
  {
    no: "01",
    title: "Create your vault",
    desc: "Sign up in seconds and spin up wallets for every account you own — no card required.",
  },
  {
    no: "02",
    title: "Log or sync",
    desc: "Add expenses in a tap or connect a feed. Casicoin sorts and tags each one for you.",
  },
  {
    no: "03",
    title: "Watch it grow",
    desc: "See where coins go, kill leaks, hit goals, and stack savings month after month.",
  },
];

export const PLANS = [
  {
    name: "Starter",
    price: "₹0",
    cadence: "forever",
    blurb: "Everything you need to start tracking.",
    features: [
      "2 wallets",
      "Unlimited transactions",
      "Auto categories",
      "Monthly insights",
      "CSV export",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Pro",
    price: "₹199",
    cadence: "per month",
    blurb: "For people serious about their coins.",
    features: [
      "Unlimited wallets",
      "Budget goals & alerts",
      "Recurring radar",
      "Forecasts & trends",
      "Casi Assistant",
      "PDF + CSV export",
    ],
    cta: "Go Pro",
    featured: true,
  },
  {
    name: "Vault",
    price: "₹499",
    cadence: "per month",
    blurb: "Power tools for teams & families.",
    features: [
      "Everything in Pro",
      "Up to 6 members",
      "Shared wallets",
      "Priority support",
      "Custom categories",
      "API access",
    ],
    cta: "Get Vault",
    featured: false,
  },
];

export const FAQS = [
  {
    q: "Is Casicoin really free to start?",
    a: "Yes. The Starter plan is free forever with no card needed. Upgrade to Pro or Vault whenever you want more power.",
  },
  {
    q: "Does it actually track cryptocurrency?",
    a: "Casicoin is a personal expense tracker with a crypto-inspired look. You can log crypto wallets alongside cash and cards to see your full money picture.",
  },
  {
    q: "How secure is my financial data?",
    a: "Every ledger is encrypted with AES-256 and protected by biometric unlock. We never sell your data — it stays yours.",
  },
  {
    q: "Can I export my data?",
    a: "Always. Export to CSV or PDF in one tap, on any plan from Pro upward, and Starter includes CSV.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "I finally see where my salary actually disappears. Cut my food delivery spend in half in one month.",
    name: "Aarav Mehta",
    role: "Product Designer",
  },
  {
    quote:
      "The crypto-style dashboard makes budgeting feel like a game. My whole family runs on a shared Vault now.",
    name: "Priya Nair",
    role: "Founder, Loomly",
  },
  {
    quote:
      "Recurring radar caught three subscriptions I forgot about. Casicoin paid for itself on day one.",
    name: "Rohan Gupta",
    role: "Freelance Developer",
  },
];
