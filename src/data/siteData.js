// On-the-fly Cloudinary CDN optimization: converts multi-MB PNGs/MP4s into lightweight WebP/AVIF (~30-60KB)
export function cldImg(url, width = 720) {
  if (!url || !url.includes('/image/upload/')) return url;
  if (url.includes('/image/upload/f_auto')) return url;
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto:eco,w_${width},c_limit/`);
}

export function cldVid(url, width = 960) {
  if (!url || !url.includes('/video/upload/')) return url;
  if (url.includes('/video/upload/f_auto')) return url;
  return url.replace('/video/upload/', `/video/upload/f_auto,q_auto:eco,w_${width},c_limit/`);
}

export const COMPANY_INFO = {
  name: 'Newark Frontiers Ltd',
  shortName: 'Newark',
  subtitle: '— Frontiers —',
  motto: 'Empowering SMEs',
  tagline: 'Empowering Growth, One Business at a Time',
  founded: '2017',
  registeredYear: '2020',
  employees: '50+',
  logoUrl: cldImg(
    'https://res.cloudinary.com/mv6tu50b/image/upload/v1781342493/ae81fb9b-4219-495d-9426-049c866c5249.png',
    240
  ),
  mainVideoUrl: cldVid(
    'https://res.cloudinary.com/mv6tu50b/video/upload/v1781504140/newark-video_sszmrc.mp4',
    960
  ),
  mainVideoPoster: cldImg(
    'https://res.cloudinary.com/mv6tu50b/image/upload/v1781500396/818296aa-1a23-44cd-b1d8-5c171975cb27.png',
    960
  ),
  boardroomVideoUrl: cldVid(
    'https://res.cloudinary.com/mv6tu50b/video/upload/v1781341156/newark-board-room_rc10ce.mp4',
    960
  ),
  description:
    'Newark is a financial services company registered in Kenya as a Credit-Only Institution specializing in loans to Enterprises, whether small, medium, or large. Newark started its operations in 2017 with a fundamental belief in promoting the growth of businesses. Our focus is investing in every dream of an entrepreneur through credit and enhancing business sustainability through financial literacy.',
  aboutFullDescription:
    'Newark Frontiers Ltd is a registered financial services company in Kenya, dedicated to providing innovative and affordable financial solutions to micro, small, and medium enterprises (MSMEs). Our mission is simple yet powerful: to offer instant access to credit while ensuring affordability, value, and a customer experience that inspires trust. By combining tailored loan facilities with practical financial education, we empower entrepreneurs to start, grow, and sustain their businesses, creating lasting impact in communities across Kenya.',
  vision: 'Oversee growth of micro, small and medium enterprises.',
  mission:
    'Provide instant loans with the aim of ensuring growth through accessibility, affordability and great customer experience.',
  ceo: {
    name: 'Margaret Gitura',
    role: 'CEO & Founder',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781499404/2fe35d10-c3ce-4978-bacc-4ed06c635a2a.png',
      640
    ),
    quote: [
      "At Newark Frontiers, we believe that behind every small business is a dream worth fighting for. Our journey is not just about providing credit—it's about walking hand in hand with entrepreneurs, celebrating their wins, and standing with them through challenges.",
      "We exist because we know that when we empower even one business, we uplift entire communities. This is more than business to us, it's a mission, and we're just getting started.",
    ],
  },
  contact: {
    address: 'Newark Towers, Kwa Nyasi Rd, Along Dagoretti Rd, Karen-end',
    postalAddress: 'Nairobi-Karen, Kwa Nyasi Road, P.O. Box 24998-00502, Karen, Nairobi, Kenya',
    email: 'information@newarkfrontiers.co.ke',
    topBarEmail: 'info@newarkfrontiers.co.ke',
    hotline: '0780 193 133',
    phone: '+254 780 193 133',
    whatsapp: '+254 780 193 133',
    whatsappClean: '254780193133',
    hr: '+254 736 638 456',
    whistleblowHotline: '+254 101 964 862',
    hours: {
      weekdays: 'Monday - Friday: 8:00 AM - 5:30 PM',
      saturday: 'Saturday: 8:00 AM - 12:30 PM',
      sunday: 'Sunday: Closed',
    },
    socials: {
      facebook: 'https://www.facebook.com/share/1AtgQmew69/',
      tiktok: 'https://www.tiktok.com/@newark_frontiers',
      linkedin: 'https://www.linkedin.com/company/newarkfrontiers-ke/',
      instagram: 'https://www.instagram.com/newarkfrontiers_ke/',
    },
  },
  stats: [
    { value: '15,000+', label: 'Lives Changed' },
    { value: '98%', label: 'Success Rate' },
    { value: '500+', label: 'Business Partners' },
  ],
  storyNumbers: [
    {
      value: '50,000+',
      label: 'MSMEs Funded',
      description: 'Empowering small businesses with accessible credit to fuel growth.',
      icon: 'Briefcase',
    },
    {
      value: '15,000+',
      label: 'Jobs Created',
      description: 'Driving economic impact by enabling job creation across communities.',
      icon: 'Users',
    },
    {
      value: '250+',
      label: 'Communities Served',
      description: 'Transforming lives in diverse regions through financial inclusion.',
      icon: 'MapPin',
    },
  ],
  impactGauges: [
    { label: 'Loan Approval Rate', percentage: 96, status: 'On Track', color: '#d2b41e' },
    { label: 'Client Retention', percentage: 94, status: 'On Track', color: '#10b981' },
    { label: 'Portfolio Growth', percentage: 89, status: 'On Track', color: '#3b82f6' },
  ],
  values: [
    {
      title: 'Empowerment',
      description:
        'We believe in the potential of every entrepreneur and unlock their success through accessible financial solutions.',
      icon: 'Heart',
    },
    {
      title: 'Trust & Integrity',
      description: 'Relationships built on transparency, honesty, and mutual respect.',
      icon: 'Shield',
    },
    {
      title: 'Customer Focus',
      description:
        "Our clients' needs are at the heart of everything we do. We aim to deliver exceptional service and tailored solutions.",
      icon: 'UserCheck',
    },
    {
      title: 'Innovation',
      description: 'We leverage technology and creative thinking to make finance more effective.',
      icon: 'TrendingUp',
    },
    {
      title: 'Teamwork',
      description: 'We work hand in hand and support each other in all our dealings.',
      icon: 'Users',
    },
  ],
};

export const HERO_SLIDES = [
  {
    id: 1,
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781342431/e13936cd-1722-4ae0-81c5-a10a0145a62b.png',
      1280
    ),
    title: 'Empowering Dreams, One Business at a Time',
    subtitle:
      "Join thousands of entrepreneurs who've transformed their lives with Newark Frontiers",
    cta: 'Apply for Your Loan',
    ctaLink: '#our-products',
    stats: '15,000+ Lives Changed',
  },
  {
    id: 2,
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781342526/ead4ea79-40d1-4da0-80d6-7ac60f2ff5b2.png',
      1280
    ),
    title: 'Your Success Story Starts Here',
    subtitle: "From small beginnings to thriving businesses — we're here for your journey",
    cta: 'Start Your Journey',
    ctaLink: '/products/imarisha',
    stats: '98% Success Rate',
  },
  {
    id: 3,
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781342538/2e27b83d-c941-4ae7-9d34-763013c80ae6.png',
      1280
    ),
    title: 'Building Trust, Building Futures',
    subtitle: 'Partnerships that last — supporting your growth every step of the way',
    cta: 'Partner With Us',
    ctaLink: '/partners',
    stats: '500+ Business Partners',
  },
];

export const WHY_NEWARK_FEATURES = [
  {
    title: 'Quick Application Process',
    description:
      'Apply in minutes with our streamlined online process, designed for busy entrepreneurs.',
    highlight: '24–48 Hour Turnaround',
    details:
      'Minimal paperwork, fast verification by our local branch officers, and direct disbursement to your M-Pesa or bank account.',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781161952/IMG_1993_rjecfu.jpg',
      600
    ),
  },
  {
    title: 'Flexible Repayment Options',
    description:
      'Tailored repayment plans that adapt to your business’s cash flow, ensuring peace of mind.',
    highlight: 'Pay Daily or Weekly via M-Pesa',
    details:
      'Choose unlimited small daily M-Pesa payments with Imarisha, predictable weekly plans with Dumisha, or extended terms with Stawika.',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781447790/P11_ndxefn.jpg',
      600
    ),
  },
  {
    title: 'Dignified Borrowing Experience',
    description:
      'Borrow with respect and transparency, empowering your business without compromise.',
    highlight: 'Transparent Terms & Financial Literacy',
    details:
      'No hidden fees, no CRB barriers on micro-loans, and dedicated relationship officers who walk alongside your business.',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781340372/ca44b520-0eb8-43fc-9fa2-281518d5e9d4.png',
      600
    ),
  },
];

export const LOAN_PRODUCTS = {
  imarisha: {
    id: 'imarisha',
    name: 'Imarisha Loan',
    tagline:
      'Flexible financing designed to grow with your business – pay as you earn with unlimited daily payments.',
    range: 'Ksh 5,000 - Ksh 100,000',
    minAmount: 5000,
    maxAmount: 100000,
    stepAmount: 1000,
    defaultAmount: 25000,
    repaymentFrequency: 'Daily (Pay as you earn)',
    defaultDurationWeeks: 8,
    minWeeks: 4,
    maxWeeks: 16,
    dailyRateEstimate: 0.005, // 0.5% daily illustrative estimate for calculator
    badge: 'Most Popular for Daily Traders',
    shortDescription:
      'Enjoy the freedom to make multiple small payments throughout the day helping you clear your balance faster, reduce repayment stress, and stay in control of your cash flow.',
    whatIsParagraphs: [
      "Imarisha Loan is Newark Frontiers' innovative financing solution tailored for micro and small enterprises. It offers the flexibility to make multiple small payments throughout the day, allowing you to repay as your business generates income. This reduces stress, improves cash flow management, and helps you clear your balance faster.",
      "Whether you're a market vendor, shop owner, or service provider, Imarisha Loan adapts to your business rhythm, providing quick access to funds with minimal bureaucracy.",
    ],
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781343119/088e45e4-0e95-4e30-a468-d1a5107fbde1.png',
      720
    ),
    features: [
      'Unlimited daily payments – pay as you earn',
      'Flexible repayment schedules tailored to your business',
      'Low interest rates per day',
      'Quick approval process',
    ],
    benefitsTitle: 'Ready to Imarisha Your Business?',
    benefitsSubtitle:
      'Get flexible, affordable loans with unlimited daily payments for Kenyan micro-businesses. Fast approval when you need it most.',
    benefits: [
      {
        title: 'Unlimited Daily Payments',
        description: 'Make as many payments as you want throughout the day.',
        icon: 'Wallet',
      },
      {
        title: 'Flexible Schedules',
        description: 'Repayment plans customized to your business cycle.',
        icon: 'Clock',
      },
      {
        title: 'Competitive Rates',
        description: 'Low daily interest rates that protect your margins.',
        icon: 'Percent',
      },
      {
        title: 'No CRB Checks',
        description: 'Your eligibility is unaffected by your credit history.',
        icon: 'ShieldCheck',
      },
    ],
    steps: [
      {
        step: 1,
        title: 'Apply Online',
        description: 'Submit your application through our simple online form.',
      },
      {
        step: 2,
        title: 'Quick Approval',
        description: 'Get approval within hours after verification.',
      },
      {
        step: 3,
        title: 'Receive Funds',
        description: 'Funds disbursed directly to your account.',
      },
      {
        step: 4,
        title: 'Flexible Repayment',
        description: 'Pay as you earn with unlimited daily payments.',
      },
    ],
    eligibility: [
      'Registered MSMEs operating in Kenya',
      'Business operational for at least 6 months',
      'Valid business documentation',
      'Active mobile money account',
      'Minimum monthly revenue of KES 50,000',
    ],
    requirements: [
      'KRA PIN Certificate',
      'Business Registration Documents',
      '6 Months Bank/MPESA Statements',
      'ID Copy of Business Owner',
      'Recent Business Photos',
    ],
    testimonials: [
      {
        name: 'Mercy Njoki',
        role: 'Mama-Mboga Groceries',
        quote:
          'Buying stock daily was eating into my profits. Newark Frontiers gave me working capital to buy in bulk and pay back in small daily amounts as I sell.',
      },
      {
        name: 'Davidson Nduati',
        role: 'Nyama-choma & Catering',
        quote:
          'Paying bit by bit throughout the day as customers pay me via M-Pesa makes clearing my Imarisha loan effortless.',
      },
      {
        name: 'Jane Karen',
        role: 'Horticulturist',
        quote:
          'Fast approval with no CRB hurdles revived my plant nursery when I needed working capital most.',
      },
    ],
  },

  dumisha: {
    id: 'dumisha',
    name: 'Dumisha Loan',
    tagline:
      'Stability-focused financing with weekly repayments to support steady business growth.',
    range: 'Ksh 20,000 - Ksh 100,000',
    minAmount: 20000,
    maxAmount: 100000,
    stepAmount: 1000,
    defaultAmount: 50000,
    repaymentFrequency: 'Weekly Instalments',
    defaultDurationWeeks: 12,
    minWeeks: 4,
    maxWeeks: 24,
    dailyRateEstimate: 0.0045,
    badge: 'Best for Steady Weekly Cash Flow',
    shortDescription:
      'Perfect for businesses focused on stability and steady growth, the Dumisha Loan offers between Ksh 20,000 and Ksh 100,000 with a convenient weekly repayment plan.',
    whatIsParagraphs: [
      'The Dumisha Loan is designed for micro and small enterprises seeking stability and predictable growth. Offering loan amounts between KES 20,000 and KES 100,000, it features a convenient weekly repayment plan that aligns with your business’s cash flow.',
      'Ideal for businesses like retail shops, service providers, or small vendors, Dumisha Loan provides quick access to funds with a straightforward application process and low daily interest rates.',
    ],
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781343109/d37809f2-bc63-4f44-b789-edf9d48fc896.png',
      720
    ),
    features: [
      'Weekly repayments for better planning',
      'Flexible repayment schedules tailored to your cash flow',
      'Low interest rates per day',
      'Simple application process',
    ],
    benefitsTitle: 'Ready to Dumisha Your Business?',
    benefitsSubtitle:
      'Get stable, affordable loans with weekly repayments for Kenyan micro-businesses. Fast approval when you need it most.',
    benefits: [
      {
        title: 'Weekly Repayments',
        description: 'Plan your finances with predictable weekly payments.',
        icon: 'Clock',
      },
      {
        title: 'Flexible Schedules',
        description: 'Repayments tailored to your business’s cash flow.',
        icon: 'Wallet',
      },
      {
        title: 'Low Interest Rate',
        description: 'Affordable borrowing daily interest rates.',
        icon: 'Percent',
      },
      {
        title: 'Simple Application',
        description: 'Fast and easy application process.',
        icon: 'FileText',
      },
    ],
    steps: [
      {
        step: 1,
        title: 'Apply Online',
        description: 'Complete a simple online application form.',
      },
      {
        step: 2,
        title: 'Quick Approval',
        description: 'Receive approval within hours after verification.',
      },
      {
        step: 3,
        title: 'Receive Funds',
        description: 'Funds disbursed directly to your account.',
      },
      {
        step: 4,
        title: 'Weekly Repayments',
        description: 'Repay weekly to align with your business cycle.',
      },
    ],
    eligibility: [
      'Registered MSMEs operating in Kenya',
      'Business operational for at least 6 months',
      'Valid business documentation',
      'Active mobile money or bank account',
      'Minimum monthly revenue of KES 30,000',
    ],
    requirements: [
      'KRA PIN Certificate',
      'Business Registration Documents',
      '6 Months Bank/MPESA Statements',
      'ID Copy of Business Owner',
      'Recent Business Photos',
    ],
    testimonials: [
      {
        name: 'Jane W.',
        role: 'Shop Owner',
        quote:
          'Dumisha Loan gave my shop the stability to grow without the stress of daily repayments.',
      },
      {
        name: 'Peter M.',
        role: 'Market Vendor',
        quote:
          'The weekly repayment plan fits perfectly with my business cash flow. Highly recommend!',
      },
      {
        name: 'Aisha K.',
        role: 'Service Provider',
        quote:
          'With Dumisha, I could plan my finances better and focus on expanding my services.',
      },
    ],
  },

  stawika: {
    id: 'stawika',
    name: 'Stawika Loan',
    tagline:
      'Premium business financing for established entrepreneurs ready to build something extraordinary.',
    range: 'Ksh 100,000 - Ksh 1,000,000',
    minAmount: 100000,
    maxAmount: 1000000,
    stepAmount: 10000,
    defaultAmount: 300000,
    repaymentFrequency: 'Monthly / Customized Schedule',
    defaultDurationWeeks: 24,
    minWeeks: 12,
    maxWeeks: 52,
    dailyRateEstimate: 0.0035,
    badge: 'Premium Enterprise & Logbook Financing',
    collateralNote:
      'Note: Stawika Loan requires a vehicle logbook as collateral security. Additional documentation will be required during the application process.',
    shortDescription:
      'Our premium business loan designed for established entrepreneurs ready to take their ventures to the next level. With higher limits and exclusive benefits, Stawika empowers you to build something extraordinary.',
    whatIsParagraphs: [
      'Stawika Loan is our premium business financing solution designed for established entrepreneurs ready to take their ventures to the next level. Offering loan amounts between KES 100,000 and KES 1,000,000, it provides the capital needed for significant business expansion, equipment purchases, or major operational improvements.',
      'With exclusive benefits including dedicated relationship management, priority processing, and business advisory services, Stawika Loan empowers you to build something extraordinary. Perfect for manufacturers, contractors, established retailers, and growing service businesses seeking substantial capital for strategic growth.',
    ],
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781343128/cc0ac2df-e5a1-4e07-842d-d7ffccb60a7a.png',
      720
    ),
    features: [
      'Premium loan amounts up to Ksh 1,000,000',
      'Extended repayment periods for major investments',
      'Dedicated relationship manager support',
      'Priority processing and approval',
      'Competitive rates for large amounts',
      'Business growth advisory services',
    ],
    benefitsTitle: 'Ready to Stawika Your Business?',
    benefitsSubtitle:
      'Get premium financing with substantial loan amounts for established Kenyan businesses. Expert support and advisory services included.',
    benefits: [
      {
        title: 'Premium Loan Amounts',
        description: 'Access up to KES 1,000,000 for major business investments.',
        icon: 'Building2',
      },
      {
        title: 'Dedicated Relationship Manager',
        description: 'Personal support throughout your loan journey.',
        icon: 'Headphones',
      },
      {
        title: 'Priority Processing',
        description: 'Fast-track approval for established businesses.',
        icon: 'Award',
      },
      {
        title: 'Business Advisory Services',
        description: 'Strategic guidance to maximize your growth potential.',
        icon: 'TrendingUp',
      },
    ],
    steps: [
      {
        step: 1,
        title: 'Submit Application',
        description: 'Complete our comprehensive application with business documentation.',
      },
      {
        step: 2,
        title: 'Business Assessment',
        description: 'Our experts evaluate your business for premium qualification.',
      },
      {
        step: 3,
        title: 'Priority Approval',
        description: 'Fast-track processing with dedicated support team.',
      },
      {
        step: 4,
        title: 'Premium Service',
        description: 'Receive funds with ongoing relationship management support.',
      },
    ],
    eligibility: [
      'Registered MSMEs operating in Kenya for 12+ months',
      'Strong business operational history and growth trajectory',
      'Valid business licenses and permits',
      'Active business bank account with transaction history',
      'Minimum monthly revenue of KES 200,000',
      'Vehicle logbook as collateral security',
    ],
    requirements: [
      'KRA PIN Certificate',
      'Comprehensive Business Registration Documents',
      '12 Months Bank Statements & Financial Records',
      'ID Copy of Business Owner & Directors',
      'Recent Business Photos & Location Details',
      'Vehicle Logbook (Original)',
      'Vehicle Insurance & Valuation Report',
      'Business License & Trade Permits',
    ],
    testimonials: [
      {
        name: 'Michael K.',
        role: 'Manufacturing Business',
        quote:
          'Stawika Loan transformed my business. The higher amount allowed me to expand my operations significantly.',
      },
      {
        name: 'Grace N.',
        role: 'Logistics Company',
        quote:
          'Having a dedicated relationship manager made all the difference. Professional service at every step.',
      },
      {
        name: 'Samuel O.',
        role: 'Construction Contractor',
        quote:
          'The business advisory services helped me make strategic decisions that doubled my revenue.',
      },
    ],
  },
};

export const SUCCESS_STORIES = [
  {
    id: '1',
    name: 'Jane Karen',
    industry: 'Horticulturist',
    description:
      "Watching my plant nursery wilt under poor capital broke my heart. Newark Frontiers didn't just provide working capital; they revived my entrepreneur's dream. Today, my nursery flourishes with quality seedlings, and the steady income has brought profound peace and stability to my household.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781500890/32beac1e-353a-4de7-9579-681fe22ca0d2.png',
      560
    ),
  },
  {
    id: '2',
    name: 'Mercy Wangui',
    industry: 'Bags Retailer',
    description:
      "I always dreamed of running a premier bag boutique, but stocking high-quality designs required capital I didn't have. The financial boost from Newark Frontiers completely changed my trajectory. Now, my shop is fully stocked, my customer base has quadrupled, and I finally have the financial freedom to build a secure lifestyle.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781503112/14031b4b-a561-49c2-a29d-29685ec9e606.png',
      560
    ),
  },
  {
    id: '3',
    name: 'Davidson Nduati',
    industry: 'Nyama-choma & Catering',
    description:
      "My Nyama-choma grill could barely keep up with demand, limiting my life's potential. Newark Frontiers believed in me, funding upgraded modern equipment. Seeing happy customers flock to my busy tables fills me with immense pride, and my enhanced standard of living is a dream come true.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781501063/8ce64e61-fc52-4d02-82a1-2c79ee3afe10.png',
      560
    ),
  },
  {
    id: '4',
    name: 'Mary Jane',
    industry: 'Liquor Store',
    description:
      "Keeping adequate stock for my liquor store was a challenge until Newark Frontiers stepped in. Their loan helped me maintain better inventory and attract more customers. Sales have picked up and I'm seeing steady growth. I'm thankful for their commitment to supporting small businesses.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781340917/38d719ad-bee2-4b69-be01-49346eece541.png',
      560
    ),
  },
  {
    id: '5',
    name: 'Mercy Njoki',
    industry: 'Mama-Mboga Groceries',
    description:
      "As a vegetable vendor, buying stock daily was eating into my profits. Newark Frontiers gave me working capital to buy in bulk and improve my margins. Business is better now and I can provide for my family more comfortably. They truly believe in investing in every entrepreneur's dream.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781503868/60af3ee4-c5e4-4571-b20d-11db02dd0d7f.png',
      560
    ),
  },
  {
    id: '6',
    name: 'Jane Janet',
    industry: 'Poultry Farmer',
    description:
      'I needed to expand my flock and upgrade my feeding equipment to increase production. Newark Frontiers gave me the credit that made it possible. My egg and broiler yields have grown significantly and I now supply more buyers consistently. They understand what small-scale farmers need to move forward.',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781501307/76a5674d-eea7-416a-a40d-f6cbde19cc07.png',
      560
    ),
  },
  {
    id: '7',
    name: 'Joy Wangechi',
    industry: 'Mama-Mboga Groceries',
    description:
      "Running my vegetable business with little capital was difficult. Newark Frontiers gave me the loan I needed to buy directly from farmers and increase my stock. My earnings have improved and I can now plan for the future. I'm happy they invested in my business growth.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781501130/da9353b7-60f7-4ae1-8d4a-de0e29c322ab.png',
      560
    ),
  },
  {
    id: '8',
    name: 'John Obiero',
    industry: 'Automobile Mechanic',
    description:
      "My garage was turning away work because I couldn't afford the spare parts and tools I needed. Newark Frontiers came through with credit that let me stock up and expand my bay. I now handle more vehicles, take on bigger jobs, and my income has grown steadily. They get what it takes to run a small workshop.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781503033/37fd51f7-d015-4997-8219-0d65ac306145.png',
      560
    ),
  },
  {
    id: '9',
    name: 'Veronica Wangechi',
    industry: 'Retailer',
    description:
      "My retail business needed an injection of capital to expand product variety. Newark Frontiers made it possible with their loan services. Sales have increased and I'm making better profits now. I appreciate how they focus on enhancing business sustainability for entrepreneurs like me.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781501285/83b87b9e-912e-4f51-b58e-4f7c1c5902e2.png',
      560
    ),
  },
  {
    id: '10',
    name: 'Kenneth Tumbo',
    industry: 'Liquor Store',
    description:
      "My liquor store needed more working capital to stock popular products and compete better. Newark Frontiers provided the credit I needed at the right time. Business has improved and I'm seeing steady growth. Their commitment to helping SMEs grow is something I truly value.",
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781501332/ec97c958-e780-4ee1-886a-b346406467de.png',
      560
    ),
  },
];

export const GALLERY_MEDIA = [
  {
    id: 1,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781341017/edface71-fec3-471f-bf14-1cfda30fae7f.png', 600),
    alt: 'Newark Frontiers Field Engagement',
    category: 'Team & Branches',
  },
  {
    id: 2,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781161962/IMG_0250_erlmpb.jpg', 600),
    alt: 'Newark Frontiers Team Collaboration',
    category: 'Team & Branches',
  },
  {
    id: 3,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781340372/ca44b520-0eb8-43fc-9fa2-281518d5e9d4.png', 600),
    alt: 'Empowering Kenyan Entrepreneurs',
    category: 'Entrepreneurs',
  },
  {
    id: 4,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781340723/09b5d96f-2b7d-49a3-832c-4f2d400e1d27.png', 600),
    alt: 'Client Support & Financial Literacy',
    category: 'Team & Branches',
  },
  {
    id: 5,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781161628/IMG_1853_feucyj.jpg', 600),
    alt: 'Newark Frontiers Corporate Event',
    category: 'Community Impact',
  },
  {
    id: 6,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781161658/IMG_0068_plcjsg.jpg', 600),
    alt: 'Customer Service Excellence',
    category: 'Team & Branches',
  },
  {
    id: 7,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781161336/IMG_0103_em5jl7.jpg', 600),
    alt: 'Branch Operations & Advisory',
    category: 'Team & Branches',
  },
  {
    id: 8,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781161952/IMG_1993_rjecfu.jpg', 600),
    alt: 'Quick Application & Onboarding',
    category: 'Team & Branches',
  },
  {
    id: 9,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503258/f52bd290-d40c-4548-a18f-9b47ad9cb6b2.png', 600),
    alt: 'MSME Business Growth Partner',
    category: 'Entrepreneurs',
  },
  {
    id: 10,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503204/8c3e9a47-fc46-4ffc-9aaf-2e19bb41fa60.png', 600),
    alt: 'Small Business Success in Kenya',
    category: 'Entrepreneurs',
  },
  {
    id: 11,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503190/f1340715-9f7f-4da4-86a7-28cddc0878d4.png', 600),
    alt: 'Market Traders Empowerment',
    category: 'Community Impact',
  },
  {
    id: 12,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503225/508f4094-37d0-4329-82e3-c5d31cc7de02.png', 600),
    alt: 'Retail Store Expansion',
    category: 'Entrepreneurs',
  },
  {
    id: 13,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503247/dfd25f85-f03d-422e-816b-e0c9742120b1.png', 600),
    alt: 'Local Enterprise Support',
    category: 'Community Impact',
  },
  {
    id: 14,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503112/14031b4b-a561-49c2-a29d-29685ec9e606.png', 600),
    alt: 'Mercy Wangui - Bags Boutique',
    category: 'Entrepreneurs',
  },
  {
    id: 15,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503048/d49aaf85-11ad-43f4-b520-2e76563eabab.png', 600),
    alt: 'Agribusiness & Trade Financing',
    category: 'Community Impact',
  },
  {
    id: 16,
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781503033/37fd51f7-d015-4997-8219-0d65ac306145.png', 600),
    alt: 'John Obiero - Auto Workshop',
    category: 'Entrepreneurs',
  },
];

// All 55 branches across Kenya
export const BRANCHES = [
  {
    id: 0,
    name: 'KAREN (HEAD OFFICE)',
    region: 'Nairobi & Metropolitan',
    address: 'Newark Towers, Kwa Nyasi Rd, Along Dagoretti Rd, Karen, Nairobi',
    lat: -1.2975744,
    lng: 36.6842126,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
    phone: '+254 780 193 133',
    isHQ: true,
  },
  {
    id: 1,
    name: 'AHERO',
    region: 'Nyanza & Western',
    address: 'Ahero Jaroya Plaza, Second Floor, Ahero, Kenya',
    lat: -0.172399,
    lng: 34.919004,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 2,
    name: 'BOMET',
    region: 'Rift Valley',
    address: 'Bomet Isenya Building, 2nd Floor Room 1, Bomet, Kenya',
    lat: -0.7196054,
    lng: 35.2399625,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 3,
    name: 'BONDO',
    region: 'Nyanza & Western',
    address: 'Bondo Opposite West End Hotel, San King, 2nd Floor Door No 1, Bondo, Kenya',
    lat: -0.1006181,
    lng: 34.2253023,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 4,
    name: 'BUNGOMA',
    region: 'Nyanza & Western',
    address: 'Bungoma Shreeji - Ola Petrol Station, 1st Floor, Bungoma, Kenya',
    lat: 0.5635,
    lng: 34.5606,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 5,
    name: 'BUSIA',
    region: 'Nyanza & Western',
    address: 'Busia Benna Plaza, Busia, Kenya',
    lat: 0.4608,
    lng: 34.1115,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 6,
    name: 'DAGORETTI',
    region: 'Nairobi & Metropolitan',
    address: 'Dagoretti Equity Building, 1st Floor Room 5, Dagoretti, Kenya',
    lat: -1.2834513,
    lng: 36.7246728,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 7,
    name: 'ELDORET',
    region: 'Rift Valley',
    address: 'Eldoret Riati House, 1st Floor Room 6, Eldoret, Kenya',
    lat: 0.5198329,
    lng: 35.2715481,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 8,
    name: 'EMBU',
    region: 'Central & Eastern',
    address: 'Embu Cyclet Building, 1st Floor Room 10, Embu, Kenya',
    lat: -0.5359479,
    lng: 37.6652884,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 9,
    name: 'ENGINEER',
    region: 'Central & Eastern',
    address: 'Engineer Kahuru Building, 1st Floor Door 3, Engineer, Kenya',
    lat: -0.6053885,
    lng: 36.5776879,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 10,
    name: 'HOMABAY',
    region: 'Nyanza & Western',
    address: "Homabay Next to Governor's Park, Equity Building 3rd Floor, Homabay, Kenya",
    lat: -0.5273,
    lng: 34.4571,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 11,
    name: 'ITEN',
    region: 'Rift Valley',
    address: 'Iten Kamogich Plaza, First Floor Room 2, Iten, Kenya',
    lat: 0.6730702,
    lng: 35.5102633,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 12,
    name: 'JUJA',
    region: 'Nairobi & Metropolitan',
    address: 'Juja Professional Plaza, 2nd Floor Door 2, Juja, Kenya',
    lat: -1.105451,
    lng: 37.0126648,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 13,
    name: 'KABARNET',
    region: 'Rift Valley',
    address: 'Kabarnet Sunrise Arcade FF1, Kabarnet, Kenya',
    lat: 0.496524,
    lng: 35.743139,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 14,
    name: 'KAJIADO',
    region: 'Nairobi & Metropolitan',
    address: 'Kajiado Emerald Center, 1st Floor, Kajiado, Kenya',
    lat: -1.8524,
    lng: 36.7768,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 15,
    name: 'KAKAMEGA',
    region: 'Nyanza & Western',
    address: 'Kakamega Akash Bookshop, 2nd Floor, Kakamega, Kenya',
    lat: 0.2827,
    lng: 34.7519,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 16,
    name: 'KANGARI',
    region: 'Central & Eastern',
    address: 'Kangari Building Fragic Plaza, Room 8, Kangari, Kenya',
    lat: -0.8167,
    lng: 36.9667,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 17,
    name: 'KAPSABET',
    region: 'Rift Valley',
    address: 'Kapsabet Eden Plaza, 4th Floor, Kapsabet, Kenya',
    lat: 0.2004978,
    lng: 35.1011501,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 18,
    name: 'KENOL',
    region: 'Central & Eastern',
    address: 'Kenol Liberty Plaza, Second Floor, Kenol, Kenya',
    lat: -0.9392976,
    lng: 37.1227711,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 19,
    name: 'KERICHO',
    region: 'Rift Valley',
    address: 'Kericho KWFT Building, 2nd Floor Room 24 B, Kericho, Kenya',
    lat: -0.3689,
    lng: 35.2863,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 20,
    name: 'KERUGOYA',
    region: 'Central & Eastern',
    address: 'Kerugoya Opposite Old Stage, Kerugoya, Kenya',
    lat: -0.49633,
    lng: 37.278584,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 21,
    name: 'KIAMBU',
    region: 'Nairobi & Metropolitan',
    address: 'Kiambu Biz Hub Plaza, 3rd Floor Room 1, Kiambu, Kenya',
    lat: -1.1714,
    lng: 36.8356,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 22,
    name: 'KIMILILI',
    region: 'Nyanza & Western',
    address: 'Kimilili Near Co-op Bank, Bliss Hospital 2nd Floor 1st Door, Kimilili, Kenya',
    lat: 0.7852779,
    lng: 34.728181,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 23,
    name: 'KINOO',
    region: 'Nairobi & Metropolitan',
    address: 'Kinoo Tatahotte - Equity Afia Building, 1st Floor Room 7A, Kinoo, Kenya',
    lat: -1.2553597,
    lng: 36.6941523,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 24,
    name: 'KIRIAINI',
    region: 'Central & Eastern',
    address: 'Kiriaini Amica Plaza, 2nd Floor Room 207, Kiriaini, Kenya',
    lat: -0.6012875,
    lng: 36.9517539,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 25,
    name: 'KITALE',
    region: 'Rift Valley',
    address: 'Kitale Alakara Building, Opposite Forbes Lounge 1st Floor, Kitale, Kenya',
    lat: 1.018076,
    lng: 35.000236,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 26,
    name: 'KITENGELA',
    region: 'Nairobi & Metropolitan',
    address: 'Kitengela Milele Center, Kitengela, Kenya',
    lat: -1.474564,
    lng: 36.95907,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 27,
    name: 'LIMURU',
    region: 'Nairobi & Metropolitan',
    address: 'Limuru Kirk House, 2nd Floor, Limuru, Kenya',
    lat: -1.1069,
    lng: 36.6429,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 28,
    name: 'LITEIN',
    region: 'Rift Valley',
    address: 'Litein Tugtwo Building, Room 13A, Litein, Kenya',
    lat: -0.5825,
    lng: 35.1897,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 29,
    name: 'LUANDA',
    region: 'Nyanza & Western',
    address: 'Luanda Opposite Triple T Hotel, Luanda, Kenya',
    lat: 0.0192065,
    lng: 34.5967674,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 30,
    name: 'MATUNDA',
    region: 'Rift Valley',
    address: 'Matunda Adiza Plaza, 2nd Floor, Matunda, Kenya',
    lat: 0.8225,
    lng: 35.1322,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 31,
    name: 'MBALE',
    region: 'Nyanza & Western',
    address: 'Mbale Chambers Building, 1st Floor Room 101, Next to Hass Petrol Station, Mbale, Kenya',
    lat: 0.083501,
    lng: 34.7203265,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 32,
    name: 'MIGORI',
    region: 'Nyanza & Western',
    address: 'Migori Safaricom Building, 2nd Floor, Migori, Kenya',
    lat: -1.0634,
    lng: 34.4731,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 33,
    name: 'MOLO',
    region: 'Rift Valley',
    address: 'Molo Generation Plaza, 1st Floor, Molo, Kenya',
    lat: -0.2488,
    lng: 35.7324,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 34,
    name: 'MUMIAS',
    region: 'Nyanza & Western',
    address: 'Mumias Amazon Hotel Behind Co-op Bank, 1st Floor, Mumias, Kenya',
    lat: 0.3351446,
    lng: 34.4833781,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 35,
    name: 'NANYUKI',
    region: 'Central & Eastern',
    address: 'Nanyuki Gold Plaza in front of Bemwaki, 1st Floor, Nanyuki, Kenya',
    lat: 0.01403,
    lng: 37.074632,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 36,
    name: 'NAROK',
    region: 'Rift Valley',
    address: 'Narok Maa Towers, 3rd Floor, Narok, Kenya',
    lat: -1.0875,
    lng: 35.8711,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 37,
    name: 'NGONG',
    region: 'Nairobi & Metropolitan',
    address: 'Ngong Robbne House - Co-op Bank Building, 1st Floor Room 3, Ngong, Kenya',
    lat: -1.3666,
    lng: 36.65,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 38,
    name: 'NYERI',
    region: 'Central & Eastern',
    address: 'Nyeri Kimondo Nguju House, 2nd Floor Room No 11, Nyeri, Kenya',
    lat: -0.4192962,
    lng: 36.9517005,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 39,
    name: 'OYUGIS',
    region: 'Nyanza & Western',
    address: 'Oyugis Rubis Petrol Station, Second Floor, Oyugis, Kenya',
    lat: -0.509908,
    lng: 34.734576,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 40,
    name: 'ONGATA RONGAI',
    region: 'Nairobi & Metropolitan',
    address: 'Rongai Macjoe Plaza, 3rd Floor Room 15D, Rongai, Kenya',
    lat: -1.3964,
    lng: 36.7575,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 41,
    name: 'RONGO',
    region: 'Nyanza & Western',
    address: 'Rongo Next to Posta, Liza Plaza 2nd Floor, Rongo, Kenya',
    lat: -0.8186517,
    lng: 34.5986205,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 42,
    name: 'RUAI',
    region: 'Nairobi & Metropolitan',
    address: 'Ruai Miranje Building, 1st Floor, Ruai, Kenya',
    lat: -1.2689967,
    lng: 36.9915483,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 43,
    name: 'RUIRU',
    region: 'Nairobi & Metropolitan',
    address: 'Ruiru View Building, Ground Floor, Ruiru, Kenya',
    lat: -1.1483,
    lng: 36.9606,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 44,
    name: 'SEREM',
    region: 'Nyanza & Western',
    address: 'Serem Next to Serem Police Station, Serem, Kenya',
    lat: 0.0779324,
    lng: 34.8555317,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 45,
    name: 'SIAYA',
    region: 'Nyanza & Western',
    address: 'Siaya Lupita Chemist Building, Siaya, Kenya',
    lat: 0.0612,
    lng: 34.2881,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 46,
    name: 'THIKA',
    region: 'Nairobi & Metropolitan',
    address: 'Thika Kigio Plaza, 2nd Floor, Thika, Kenya',
    lat: -1.036648,
    lng: 37.077523,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 47,
    name: 'TURBO',
    region: 'Rift Valley',
    address: 'Turbo Rubis Petrol Station, 1st Floor Room 1, Turbo, Kenya',
    lat: 0.6333,
    lng: 35.05,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 48,
    name: 'UGUNJA',
    region: 'Nyanza & Western',
    address: 'Ugunja Next to Well Petrol Station, Oguya Plaza 2nd Floor, Ugunja, Kenya',
    lat: 0.1636,
    lng: 34.2942,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 49,
    name: 'WANGIGE',
    region: 'Nairobi & Metropolitan',
    address: 'Wangige Walokana Building, Second Floor Room 204, Wangige, Kenya',
    lat: -1.2199335,
    lng: 36.7130199,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 50,
    name: 'WEBUYE',
    region: 'Nyanza & Western',
    address: 'Webuye Nyaange Street, Webuye, Kenya',
    lat: 0.607628,
    lng: 34.7687756,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 51,
    name: 'WOTE',
    region: 'Central & Eastern',
    address: 'Wote Soi Plaza, 2nd Floor, Wote, Kenya',
    lat: -1.7803167,
    lng: 37.6290353,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 52,
    name: 'PORT VICTORIA',
    region: 'Nyanza & Western',
    address: 'Near KCB Port Victoria, Port Victoria, Kenya',
    lat: 0.097131,
    lng: 33.977304,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 53,
    name: 'SONDU',
    region: 'Nyanza & Western',
    address: 'Gapco Plaza, 1st Floor, Market, Sondu, Kenya',
    lat: -0.390738,
    lng: 35.010213,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 54,
    name: 'KISUMU',
    region: 'Nyanza & Western',
    address: 'Harleys Building, 2nd Floor, Along Oginga Odinga Street, Kisumu, Kenya',
    lat: -0.10074,
    lng: 34.750983,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
  {
    id: 55,
    name: 'KILGORIS',
    region: 'Rift Valley',
    address: 'Lenamo Springs Hotel, 1st Floor, Kilgoris, Kenya',
    lat: -1.003493,
    lng: 34.880873,
    hours: 'Mon-Fri: 8AM-5:30PM, Sat: 8AM-12:30PM, Sun: Closed',
  },
];

export const FAQS = [
  {
    question: 'How quickly can I get a loan?',
    answer:
      'Most Imarisha and Dumisha loan applications are verified and approved within 24 to 48 hours once all basic business requirements are submitted. Funds are disbursed directly to your M-Pesa or bank account.',
  },
  {
    question: 'What documents do I need to apply?',
    answer:
      'For Imarisha and Dumisha loans, you need a copy of your National ID, KRA PIN Certificate, Business Registration or License, 6 months M-Pesa or Bank statements, and recent photos of your business. For Stawika Loans (KES 100K–1M), an original Vehicle Logbook, comprehensive insurance, and 12 months bank statements are also required.',
  },
  {
    question: 'Can I apply online?',
    answer:
      'Yes! You can start your application right here on our website by selecting Imarisha, Dumisha, or Stawika Loan, filling in your details and desired amount, and submitting. A relationship officer from your nearest Newark Frontiers branch will follow up promptly.',
  },
  {
    question: 'Do you check CRB status before approving a loan?',
    answer:
      'No CRB checks are required for our micro-enterprise products like the Imarisha Loan. We evaluate your active business cash flow and ability to repay rather than past credit bureau listings.',
  },
  {
    question: 'Do you offer refinancing or top-up options?',
    answer:
      'Yes. Clients with a strong repayment track record can qualify for loan top-ups, higher limits, or graduate from daily Imarisha loans to weekly Dumisha or premium Stawika financing.',
  },
  {
    question: 'What happens if I miss a payment?',
    answer:
      'We believe in dignified borrowing and walking hand-in-hand with entrepreneurs. If your business experiences an unexpected disruption, reach out to your branch relationship officer immediately so we can review and adjust your repayment schedule.',
  },
];

export const BLOG_CATEGORIES = [
  { id: 'all', name: 'All Posts' },
  { id: 'news-and-events', name: 'News & Events' },
  { id: 'financial-tips-and-advice', name: 'Financial Tips & Advice' },
  { id: 'stories-of-impact', name: 'Stories of Impact' },
  { id: 'rooted-in-impact', name: 'Rooted in Impact' },
];

export const BLOG_POSTS = [
  {
    id: 'cash-flow-mastery-msmes',
    title: '5 Practical Cash Flow Habits Every Kenyan MSME Should Master',
    category: 'financial-tips-and-advice',
    categoryName: 'Financial Tips & Advice',
    date: 'October 2026',
    readTime: '4 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781447790/P11_ndxefn.jpg',
      600
    ),
    excerpt:
      'Separating personal and business M-Pesa tills, matching loan repayments to daily turnover, and buying inventory in bulk can transform your profit margins.',
    content: [
      'For micro and small enterprises across Kenya, cash flow—not lack of customers—is often the biggest hurdle to sustainable growth. When daily expenses mix with household needs, restocking becomes stressful.',
      '1. Separate Business and Personal Accounts: Always use a dedicated M-Pesa Till, Pochi la Biashara, or business bank account so you can track true revenue.',
      '2. Match Repayments to Your Sales Rhythm: If your business earns daily (such as groceries, hospitality, or retail), our Imarisha Loan lets you make unlimited small daily payments as money comes in, eliminating end-of-month lump-sum pressure.',
      '3. Use Credit for Working Capital & Inventory: Borrowing to buy fast-moving stock in bulk increases your gross margin enough to cover financing costs and grow your net profit.',
    ],
  },
  {
    id: 'expanding-to-55-branches',
    title: 'Bringing Dignified Credit Closer: Now Serving 55+ Towns Across Kenya',
    category: 'news-and-events',
    categoryName: 'News & Events',
    date: 'September 2026',
    readTime: '3 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781447886/p15_fhzzd4.jpg',
      600
    ),
    excerpt:
      'From Karen and Thika to Kisumu, Eldoret, Homabay, and Port Victoria, Newark Frontiers continues to expand its footprint to serve grassroots entrepreneurs.',
    content: [
      'Since starting operations in 2017, Newark Frontiers Ltd has remained committed to a single promise: meeting entrepreneurs where they are.',
      'With over 55 active branch locations spanning Nairobi, Central, Rift Valley, Western, Nyanza, and Eastern regions, our field officers work directly in local markets and trading centers.',
      'Visit our Branches page to locate the nearest Newark Frontiers office and speak with a dedicated relationship officer today.',
    ],
  },
  {
    id: 'from-seedlings-to-stability',
    title: 'How Working Capital Revived Jane Karen’s Horticulture Business',
    category: 'stories-of-impact',
    categoryName: 'Stories of Impact',
    date: 'August 2026',
    readTime: '3 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781500890/32beac1e-353a-4de7-9579-681fe22ca0d2.png',
      600
    ),
    excerpt:
      'When seasonal cash shortages threatened her plant nursery, a tailored working capital facility helped Jane restock quality seedlings and stabilize her household income.',
    content: [
      'Agribusiness and horticulture require upfront investment in seedlings, manure, irrigation, and labor weeks before sales peak.',
      'Through Newark Frontiers, Jane accessed quick working capital without punitive collateral barriers, allowing her nursery to flourish and supply landscapers and homeowners consistently.',
    ],
  },
  {
    id: 'financial-literacy-pillar',
    title: 'Why Financial Literacy Is at the Heart of Sustainable Lending',
    category: 'rooted-in-impact',
    categoryName: 'Rooted in Impact',
    date: 'July 2026',
    readTime: '5 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781501623/daf66d4b-f05e-4716-842f-8f3274b74513.png',
      600
    ),
    excerpt:
      'Credit alone is not enough. Discover how our relationship officers walk alongside business owners to prevent over-indebtedness and build resilient enterprises.',
    content: [
      'At Newark Frontiers, we measure our success not by how much money we disburse, but by how many businesses thrive after borrowing.',
      'Our 98% client success rate is built on pairing right-sized credit with practical financial advisory—helping entrepreneurs calculate stock turnover, manage seasonal dips, and graduate sustainably from micro-loans to enterprise expansion.',
    ],
  },
  {
    id: 'choosing-imarisha-dumisha-stawika',
    title: 'Daily, Weekly, or Logbook Credit: Matching Financing to Your Business Cycle',
    category: 'financial-tips-and-advice',
    categoryName: 'Financial Tips & Advice',
    date: 'June 2026',
    readTime: '4 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781340372/ca44b520-0eb8-43fc-9fa2-281518d5e9d4.png',
      600
    ),
    excerpt:
      'Choosing the right repayment rhythm matters as much as the loan amount. Compare Imarisha, Dumisha, and Stawika based on how cash enters your till.',
    content: [
      'Every Kenyan enterprise collects revenue on a different rhythm. Matching your loan structure to that rhythm keeps working capital moving without straining weekly household or supplier commitments.',
      '1. Imarisha Loan (Ksh 5,000 – Ksh 100,000): Built for daily traders, grocers, salons, and food vendors who receive frequent M-Pesa sales throughout the day and prefer unlimited small daily repayments.',
      '2. Dumisha Loan (Ksh 20,000 – Ksh 100,000): Tailored for retail shops and service providers that prefer predictable weekly instalments aligned with steady inventory turnover.',
      '3. Stawika Loan (Ksh 100,000 – Ksh 1,000,000): Designed for established MSMEs leveraging an original vehicle logbook for larger expansion, fleet upgrades, or wholesale stock purchases.',
    ],
  },
  {
    id: 'karen-hq-and-regional-support',
    title: 'Inside Newark Towers: Supporting 56 Offices Across Four Kenyan Corridors',
    category: 'news-and-events',
    categoryName: 'News & Events',
    date: 'May 2026',
    readTime: '3 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781161962/IMG_0250_erlmpb.jpg',
      600
    ),
    excerpt:
      'How our Karen Head Office coordinates fast 24–48 hour verification and local field support across Nairobi, Central & Eastern, Rift Valley, and Nyanza & Western.',
    content: [
      'From Newark Towers along Dagoretti Road in Karen, our central operations team supports branch officers across 56 locations nationwide so entrepreneurs receive consistent service regardless of town.',
      'By pairing local branch presence in trading centers with streamlined digital review, applications move from verification to direct M-Pesa or bank disbursement within 24 to 48 hours.',
      'Visit our Branches directory to locate your closest regional office or reach our customer hotline Monday through Saturday.',
    ],
  },
  {
    id: 'bulk-stock-buying-mercy-njoki',
    title: 'Buying in Bulk: How Mercy Njoki Boosted Her Fresh Produce Margins',
    category: 'stories-of-impact',
    categoryName: 'Stories of Impact',
    date: 'April 2026',
    readTime: '3 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781503868/60af3ee4-c5e4-4571-b20d-11db02dd0d7f.png',
      600
    ),
    excerpt:
      'Buying produce in small daily portions was eating into Mercy’s net earnings. Access to working capital allowed her to purchase in bulk and repay bit by bit.',
    content: [
      'For fresh produce vendors, wholesale pricing drops significantly when buying crates and sacks in bulk—yet daily cash demands often trap small traders into paying higher retail rates every morning.',
      'With an Imarisha Loan from Newark Frontiers, Mercy stocked up directly in bulk and used unlimited daily M-Pesa repayments as customers bought throughout the day, keeping more profit in her business.',
    ],
  },
  {
    id: 'cash-flow-over-crb',
    title: 'Dignified Borrowing: Assessing Real Cash Flow Beyond Credit Bureau Listings',
    category: 'rooted-in-impact',
    categoryName: 'Rooted in Impact',
    date: 'March 2026',
    readTime: '4 min read',
    image: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781340723/09b5d96f-2b7d-49a3-832c-4f2d400e1d27.png',
      600
    ),
    excerpt:
      'Why Newark Frontiers evaluates active business cash flow and character in person rather than turning away micro-entrepreneurs over CRB barriers.',
    content: [
      'Since 2017, Newark Frontiers has focused on unlocking potential for entrepreneurs often overlooked by traditional banks. Past credit bureau records rarely reflect the resilience of an active shop, stall, or workshop.',
      'Our relationship officers visit businesses in person, review real M-Pesa or bank turnover, and structure repayments around actual daily earnings—helping over 50,000 MSMEs build steady, sustainable growth.',
    ],
  },
];

export const CAREER_OPENINGS = [
  {
    id: 'debt-recovery-agent',
    title: 'Debt Recovery Agent',
    vacancies: 'Hiring Massively',
    badge: 'Urgent Hiring',
    department: 'Credit & Recoveries',
    type: 'Full-time',
    location: 'Nationwide (55+ Branches across Kenya)',
    image: '/careers/debt-recovery-agent.webp',
    fallbackImage: '/careers/debt-recovery-agent.png',
    overview:
      'Manage assigned delinquent accounts, make consistent customer contact, negotiate realistic payment arrangements, and achieve assigned daily, weekly, and monthly collection targets within company policy and compliance standards.',
    responsibilities: [
      'Portfolio Management – Manage and actively work on all assigned delinquent accounts',
      'Customer Contact – Make consistent calls, send messages, and engage customers to secure payment.',
      'Collections – Achieve assigned daily, weekly, and monthly collection targets.',
      'PTP Management – Obtain genuine Promises to Pay (PTPs) and follow up until payment is received.',
      'Account Prioritization – Focus on high-value, high-risk, and aging/defaulted accounts.',
      "Negotiation – Understand the customer's situation and negotiate realistic payment arrangements within company policy.",
      'Follow-up – Maintain consistent follow-up on broken PTPs, pending payments, and difficult-to-reach customers.',
      'Accurate Reporting – Maintain accurate records of customer interactions, commitments, payments, and account status.',
      'Pipeline Generation – Build a genuine daily collection pipeline based on actual customer commitments.',
      'Compliance – Follow collection SOPs, company policies, and applicable regulations.',
      'Customer Relationship Management – Remain professional, respectful, and solution-oriented while pursuing payment.',
      'Escalation – Escalate difficult, fraudulent, disputed, or high-risk accounts appropriately.',
      'Performance Accountability – Meet agreed KPIs for collections, calls, interactions, PTPs, and account resolution.',
    ],
    qualifications: [
      '6 months of experience in lending or financial services.',
      'Strong analytical and communication skills.',
      'Knowledge of Kenyan financial regulations is a plus.',
    ],
  },
  {
    id: 'collections-agent',
    title: 'Collections Agent',
    vacancies: 'Hiring Massively',
    badge: 'Urgent Hiring',
    department: 'Credit & Collections',
    type: 'Full-time',
    location: 'Nationwide (55+ Branches across Kenya)',
    image: '/careers/collections-agent.webp',
    fallbackImage: '/careers/collections-agent.png',
    overview:
      'Manage active loan accounts, engage borrowers via phone and digital channels, negotiate structured repayment plans, and maintain strong portfolio performance across our branch network.',
    responsibilities: [
      'Customer Engagement – Contact active and overdue borrowers promptly via phone and SMS to support timely repayments.',
      'Repayment Restructuring – Understand borrower cash-flow challenges and negotiate practical repayment arrangements.',
      'PTP Tracking – Log genuine Promises to Pay (PTPs) and follow through until instalments settle.',
      'Branch Coordination – Partner with branch relationship officers and field teams to resolve accounts early and maintain accurate daily records.',
    ],
    qualifications: [
      '6+ months experience in collections, microfinance, lending, or customer support.',
      'Strong negotiation, communication, and telephone etiquette skills.',
      'Working knowledge of Kenyan MSME lending and mobile-money repayment workflows.',
    ],
  },
  {
    id: 'field-collections-agent',
    title: 'Field Collections Agent (FCA)',
    vacancies: 'Hiring Massively',
    badge: 'Urgent Hiring',
    department: 'Field Operations',
    type: 'Full-time',
    location: 'Nationwide (55+ Branches across Kenya)',
    image: '/careers/field-collections-agent.webp',
    fallbackImage: '/careers/field-collections-agent.png',
    overview:
      "As a Field Collections Agent, you'll be performing the same core recovery function but with an additional responsibility of physical customer engagement and field visits.",
    responsibilities: [
      'Field Collections – Recover outstanding debts through physical visits to customers.',
      'Account Visits – Conduct the required number of productive customer visits daily.',
      'Locate Customers – Trace customers who are unreachable through phone-based collection',
    ],
    qualifications: [
      '6 months of experience in customer support.',
      'Excellent communication and problem-solving skills.',
      'Ability to work in a fast-paced environment.',
    ],
  },
];


