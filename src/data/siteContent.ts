export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface PlanItem {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: string;
  annualPrice: string;
  features: string[];
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  alt: string;
  caption: string;
}

export const SITE_BRAND = {
  name: 'Aman AI',
  tagline: 'Welcome to Community Banking',
  heroSubtitle:
    'A cooperative banking initiative built to empower communities with transparent records, affordable loans, safe deposits, and member-owned digital access.',
  apkFileName: 'Aman_AI.apk',
  apkVersion: 'v2.4 · Android App',
};

export const ABOUT_CONTENT = {
  heading: 'About Us',
  paragraphs: [
    'Welcome to Aman AI, a cooperative banking initiative built to empower our community. We believe in transparent, secure, and people-focused financial services that help members save, invest, and grow together.',
    'Our mission is to provide affordable loans, safe deposit options, and fair investment opportunities for individuals and groups. By pooling resources, we ensure that every member benefits from collective strength and shared prosperity.',
  ],
  closing:
    'Whether you are saving for the future, requesting a loan, or investing in community projects, Aman AI is here to support you every step of the way.',
  differentiatorsTitle: 'What makes us different?',
  differentiators: [
    {
      label: 'Community-driven',
      detail: 'owned and managed by members',
    },
    {
      label: 'Transparent records',
      detail: 'every transaction is logged and accessible',
    },
    {
      label: 'Fair interest rates',
      detail: 'designed to support growth, not burden',
    },
    {
      label: 'Digital access',
      detail: 'simple dashboards, reports, and secure online services',
    },
  ],
};

export const VISION_MISSION = {
  heading: 'Vision & Mission',
  vision: {
    title: 'Our Vision',
    text: 'To be the most trusted community-driven cooperative bank, enabling financial independence and prosperity for every member.',
  },
  mission: {
    title: 'Our Mission',
    text: 'To deliver accessible, transparent, and affordable banking services that empower individuals and groups to save, invest, and grow together.',
  },
};

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Integrity',
    description: 'We uphold honesty and fairness in every transaction.',
  },
  {
    index: '02',
    title: 'Transparency',
    description: 'Clear records and open communication build trust with our members.',
  },
  {
    index: '03',
    title: 'Growth',
    description: 'We empower members to achieve financial independence and prosperity.',
  },
  {
    index: '04',
    title: 'Community',
    description: 'Our strength lies in collective effort and shared success.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'deposits',
    number: '01',
    title: 'Deposits',
    description: 'Secure savings accounts with fair interest rates.',
    highlights: [
      'Monthly Nepali calendar year tracking (e.g. 2083)',
      'Instant member share valuation & deposit verification',
      'Transparent passbook logs accessible to every group member',
    ],
  },
  {
    id: 'investments',
    number: '02',
    title: 'Investments',
    description: 'Opportunities to grow wealth through community projects.',
    highlights: [
      'Collective resource pooling for community initiatives',
      'Automated daily interest accrual & principal tracking',
      'Clear group reports on return and remaining balance',
    ],
  },
  {
    id: 'loans',
    number: '03',
    title: 'Loans',
    description: 'Affordable loans designed to support growth, not burden.',
    highlights: [
      'Flexible annual interest rates set transparently by the group',
      'Discount calculation and partial principal repayment support',
      'Fast member eligibility verification based on shares',
    ],
  },
  {
    id: 'digital-banking',
    number: '04',
    title: 'Digital Banking',
    description: 'Easy dashboards, reports, and secure online services.',
    highlights: [
      'Live financial overview across deposits, withdrawals, and expenses',
      'Role-based access for Group Members and Super Admins',
      'Companion Android app and web portal synchronization',
    ],
  },
];

export const SERVICE_PLANS: PlanItem[] = [
  {
    id: 'basic',
    name: 'Basic Plan (Free)',
    subtitle: 'Ideal for community groups starting out.',
    monthlyPrice: 'NPR 000/mo',
    annualPrice: 'NPR 0,000/year',
    features: ['Savings Account', 'Basic Loan Access', 'Online Dashboard'],
    featured: false,
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    subtitle: 'Best for growing community groups.',
    monthlyPrice: 'NPR 0,000/mo',
    annualPrice: 'NPR 00,000/year',
    features: ['Savings + Investment', 'Loan Discounts', 'Group Reports'],
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    subtitle: 'For larger groups with advanced needs.',
    monthlyPrice: 'NPR 0,000/mo',
    annualPrice: 'NPR 00,000/year',
    features: ['Advanced Investment Tools', 'Higher Loan Limits', 'Priority Support'],
    featured: false,
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plan',
    subtitle: 'Tailored for cooperatives & institutions.',
    monthlyPrice: 'NPR 0,000/mo',
    annualPrice: 'NPR 00,000/year',
    features: ['Custom Solutions', 'Dedicated Manager', 'Full Digital Banking Suite'],
    featured: false,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'financial-dashboard',
    category: 'Financial Ledger',
    title: 'Dashboards',
    alt: 'Financial Summary Dashboard',
    caption: 'Real-time net balance, total deposits, investments, interest gain, withdrawals, and expenses.',
  },
  {
    id: 'group-dashboard',
    category: 'Share Analytics',
    title: 'Dashboards',
    alt: 'Group Share Overview Dashboard',
    caption: 'Live group pool metrics including remaining balance, amount per share, active members, and total shares.',
  },
  {
    id: 'members-action',
    category: 'Member Onboarding',
    title: 'Members in Action',
    alt: 'Members Saving Together',
    caption: 'Register new community members with Member ID, joining date, contact info, and share allocation.',
  },
  {
    id: 'deposits-action',
    category: 'Savings & Nepali Calendar',
    title: 'Deposits in Action',
    alt: 'Deposits Entry Form',
    caption: 'Log verified savings deposits with member balance lookup, Nepali year (2083), and month tracking.',
  },
  {
    id: 'investments-action',
    category: 'Capital Allocation',
    title: 'Investments in Action',
    alt: 'Investments Entry Form',
    caption: 'Issue member loans or community investments with custom principal, annual interest rate, and start date.',
  },
  {
    id: 'payments-action',
    category: 'Interest & Repayment',
    title: 'Payments in Action',
    alt: 'Payments Settlement View',
    caption: 'Track accrued interest, apply percentage discounts, and settle interest or principal payments cleanly.',
  },
];

export const CONTACT_DETAILS = {
  name: 'Aman',
  phoneDisplay: '+977-9801065996',
  phoneHref: 'tel:+9779801065996',
  secondaryPhone: '',
  email: 'ay9701066@gmail.com',
  emailHref: 'mailto:ay9701066@gmail.com',
  whatsappHref: 'https://wa.me/9779801065996',
  address: 'Kalaiya, Bara',
  socials: [
    { label: 'WhatsApp', href: 'https://wa.me/9779801065996' },
  ],
};

export const PORTFOLIO_DATA = {
  initials: 'AM',
  fullName: 'Aman',
  role: 'Aman AI Founder & Web Designer',
  status: 'Available for Opportunities',
  summary:
    'Building accessible, transparent community banking tools and modern responsive web applications from Kalaiya, Bara.',
  location: 'Kalaiya, Bara',
  shortLocation: 'Kalaiya, Bara',
  phones: ['+977-9801065996'],
  email: 'ay9701066@gmail.com',
  whatsapp: '+977-9801065996',
  careerObjective:
    'Committed to creating straightforward, trustworthy digital banking platforms and responsive web interfaces for community groups.',
  keyStrengths: ['Analytical & Optimistic', 'Cooperative FinTech', 'Responsive Web Design'],
  personalProfile: [
    { label: 'Name', value: 'Aman' },
    { label: 'Phone', value: '+977-9801065996' },
    { label: 'Email', value: 'ay9701066@gmail.com' },
    { label: 'Address', value: 'Kalaiya, Bara' },
    { label: 'Languages Known', value: '—' },
  ],
  webSkills: [
    { name: 'HTML', level: 'Advanced', pct: 95 },
    { name: 'CSS', level: 'Advanced', pct: 90 },
    { name: 'JavaScript', level: 'Proficient', pct: 85 },
    { name: 'Responsive Design', level: 'Proficient', pct: 85 },
  ],
  otherQualifications: [
    { title: 'Web Interface Design', subtitle: 'HTML, CSS, and JavaScript systems' },
    { title: 'Cooperative Banking Tools', subtitle: 'Aman AI platform architecture' },
  ],
  personalTraits: [
    'Determined',
    'Team Work',
    'Analytical Skills',
    'Optimistic',
    'Punctual',
    'Problem Solving',
  ],
  experience: {
    role: 'Web Designer & Developer',
    company: 'Aman AI',
    duration: 'Active',
    description:
      'Designing responsive interfaces and transparent digital cooperative banking tools.',
    url: '',
    areaOfInterest: 'Responsive Website Development',
  },
  academics: [
    {
      year: '—',
      qualification: '—',
      institution: '—',
      board: '—',
      percentage: '—',
    },
  ],
  extraCurricular: ['—'],
  hobbies: ['Web Design', 'Community Technology'],
};
