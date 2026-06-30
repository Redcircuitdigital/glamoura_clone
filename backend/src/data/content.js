// Content data structure for NEXTEL app
// All text sourced from rawText.txt

const contentData = {
  // App metadata
  app: {
    name: "NEXTEL CONNECT",
    tagline: "Reverse the traditional telecom system",
    description: "Earn revenue from your network activity",
    version: "1.0.0",
    logoUrl: "https://nextelconnect.app/logo.png",
  },

  // Hero section
  hero: {
    title: "NEXTEL reverses the traditional telecom system",
    subtitle: "Instead of paying for every minute you use, those same minutes flow value back to you.",
    badge: "NEXTEL telecom evolution",
    primaryCta: "Create an Account",
    secondaryCta: "Post Status and Earn",
    image: "hero-home.jpg",
  },

  // Why NEXTEL section
  whyNextel: [
    {
      id: 1,
      title: "This is 2026",
      content: "If you're still trying to earn with outdated models, you're already behind. Welcome to 2026 where speed, automation, and smart systems dominate the game.",
      icon: "zap",
    },
    {
      id: 2,
      title: "Your Device is Your Machine",
      content: "If your phone is still just for streaming music, watching videos, and chatting with foreigners and hoping it pays you're operating in an outdated system. In 2026, your device should be a real-time income machine.",
      icon: "smartphone",
    },
    {
      id: 3,
      title: "Next-Generation System",
      content: "We're about to introduce a next-generation earning system built for the modern digital economy designed to unlock multiple income streams capable of exceeding ₦2,550,000 monthly.",
      icon: "rocket",
    },
  ],

  // How it works section
  howItWorks: {
    title: "How NEXTEL works",
    eyebrow: "Earnings",
    items: [
      {
        id: 1,
        title: "Activate Your Account",
        body: "Register with your basic info and activate your account with ₦14,000. Unlock the mobile dashboard, reward streams, and activation flow.",
        reward: "Instant access",
        icon: "users",
      },
      {
        id: 2,
        title: "Build Your Network",
        body: "Just a minimum of 10 active numbers in your contact list will generate millions overtime for you. Every verified contact earns you real revenue shares.",
        reward: "Up to ₦2.5M/month",
        icon: "network",
      },
      {
        id: 3,
        title: "Earn Real Revenue",
        body: "Instead of 100% of revenue going to the network, our wholesale agreement reroutes a percentage downstream to you. Revenue is tied to real activations and measurable usage.",
        reward: "Daily payouts",
        icon: "trending-up",
      },
      {
        id: 4,
        title: "Cash Out Anytime",
        body: "Move from reserved balances to withdrawal actions in your dashboard. Activated accounts can withdraw to any currency of your choice.",
        reward: "Zero restrictions",
        icon: "wallet",
      },
    ],
  },

  // Features section
  features: {
    title: 'Features',
    eyebrow: 'Products',
    items: [
      {
        id: 1,
        title: 'NEXTEL eSIM',
        body: 'The NEXTEL eSIM is a unique virtual number that authenticates your membership and verifies your existence on the NEXTEL network. It serves as your membership card, your financial access pass, and your proof of belonging. You can choose between Diamond eSIM for basic benefits and Royal eSIM for premium benefits.',
        image: 'nextel esim.jpg',
      },
      {
        id: 2,
        title: 'NEXTEL Airtime',
        body: 'Banks, fintechs, and aggregators found a way to sit between users and recharge or data. For years, users put in money while others took the value out. NEXTEL breaks that rule by building shared revenue infrastructure directly on top of telecom, not another VTU app.',
        image: 'NEXTEL AIRTIME.jpg',
      },
      {
        id: 3,
        title: 'NEXTEL WiFi Router - Connect, Browse and Earn',
        body: 'The NEXTEL WiFi Router delivers fast, reliable internet for homes and businesses with reward opportunities through sponsored campaigns. Subscribe to a plan, connect your devices, and browse, stream, learn, or work. Eligible participation in sponsored content can earn rewards, subject to campaign availability and eligibility.',
        image: 'NEXTEL WIFI ROUTERS.jpg',
      },
    ],
  },

  // The Opportunity section
  opportunity: {
    title: "The ₦9 Trillion Goldmine",
    content: "Recent financial data proves that Nigerian consumers spent a staggering ₦9 trillion on airtime and data services in a single year. For over two decades, this massive pie has been locked behind closed doors. Today, we are completely breaking down those boardroom doors.",
    highlights: [
      "₦9 trillion industry is completely recession-proof",
      "You're positioned directly at the very top of this financial stream",
      "Even a tiny fraction means millions of Naira monthly",
      "Iron-clad infrastructure already built",
      "The wealth is guaranteed because the talking will never stop",
    ],
  },

  // Membership section
  membership: {
    title: "What activation unlocks",
    eyebrow: "Membership",
    benefits: [
      "Access to the mobile-first dashboard",
      "Real-time revenue tracking and insights",
      "Network growth tools and contact management",
      "Withdrawal capabilities to any currency",
      "Priority support and early feature access",
      "Distributor-level earning opportunities",
      "KYC verification and account security",
      "Premium notifications and analytics",
    ],
  },

  // Testimonials/Results section
  results: {
    title: "NEXTEL result stream",
    eyebrow: "Proof",
    disclaimer: "Earnings vary by activity, engagement, and approval quality. Individual results will differ.",
    images: [
      "gallery-1.jpg",
      "gallery-2.jpg",
      "gallery-3.jpg",
      "gallery-4.jpg",
      "gallery-5.jpg",
      "gallery-6.jpg",
      "gallery-7.jpg",
      "gallery-8.jpg",
    ],
  },

  // Videos section
  videos: {
    hero: {
      title: "See NEXTEL in motion",
      videoUrl: null, // URL to video
      posterImage: "hero-home.jpg",
    },
    story: {
      title: "NEXTEL network highlight",
      videoUrl: null,
      posterImage: "gallery-1.jpg",
    },
  },

  // FAQ section
  faqs: [
    {
      id: 1,
      question: "How do I earn?",
      answer: "You earn from network activity, verified minutes, referrals, and distributor-level opportunities. The system automatically allocates revenue based on active SIMs and usage.",
    },
    {
      id: 2,
      question: "What is the fee?",
      answer: "The onboarding fee is ₦14,000 and unlocks the mobile dashboard, reward streams, and activation flow.",
    },
    {
      id: 3,
      question: "Can I withdraw?",
      answer: "Yes. Activated accounts can move from reserved balances to withdrawal actions in the dashboard. You can withdraw to any currency of your choice.",
    },
    {
      id: 4,
      question: "How long does activation take?",
      answer: "Activation is instant once you complete registration and payment. Your dashboard becomes fully accessible immediately.",
    },
    {
      id: 5,
      question: "What about taxes?",
      answer: "We handle all compliance and tax documentation. Our system is fully licensed and operates under NCC-approved MVNO framework.",
    },
  ],

  // Announcements
  announcements: [
    {
      id: 1,
      type: "promotion",
      title: "Welcome Bonus",
      message: "New users get ₦50,000 welcome bonus in their account",
      icon: "gift",
      actionUrl: "/register",
    },
    {
      id: 2,
      type: "info",
      title: "System Maintenance",
      message: "We're rolling out new features this weekend",
      icon: "info",
      actionUrl: null,
    },
  ],

  // Courses/Paths
  courses: [
    {
      id: 1,
      title: "Network Basics",
      description: "Learn how to build and manage your NEXTEL network",
      level: "Beginner",
      duration: "2 hours",
      icon: "book-open",
    },
    {
      id: 2,
      title: "Revenue Optimization",
      description: "Maximize your earnings with advanced strategies",
      level: "Intermediate",
      duration: "4 hours",
      icon: "trending-up",
    },
    {
      id: 3,
      title: "Distributor Operations",
      description: "Scale to distributor level and unlock premium earnings",
      level: "Advanced",
      duration: "6 hours",
      icon: "layers",
    },
    {
      id: 4,
      title: "Compliance & KYC",
      description: "Understand regulatory requirements and verification",
      level: "Beginner",
      duration: "1 hour",
      icon: "shield",
    },
  ],
};

module.exports = contentData;
