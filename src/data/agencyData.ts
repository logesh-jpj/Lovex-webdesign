export const BRAND = {
  name: 'LOVEX WEBDESIGN',
  shortName: 'LOVEX',
  tagline: 'Creative Ideas. Digital Excellence.',
  phoneDisplay: '6385257003',
  phoneFormatted: '+91 6385257003',
  whatsappNumber: '916385257003',
  instagramDisplay: 'lovex__ webdesign',
  instagramUrl: 'https://www.instagram.com/lovex__webdesign/',
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Pricing', href: '#pricing', id: 'pricing' },
  { label: 'Portfolio', href: '#portfolio', id: 'portfolio' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export interface ServicePackage {
  name: string;
  price: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  iconName: 'globe' | 'film' | 'video' | 'book-open' | 'layers';
  packages?: ServicePackage[];
  priceRange?: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    code: 'SERVICE 01',
    title: 'WEBSITE DEVELOPMENT',
    description:
      'We create responsive, modern and professional websites that help businesses establish their online identity, showcase services and attract customers.',
    iconName: 'globe',
    packages: [
      {
        name: 'Basic Website',
        price: '₹4,999',
        features: [
          'Responsive mobile-ready layout',
          'Clean modern UI & brand colors',
          'WhatsApp & enquiry integration',
          'SEO-friendly page structure',
        ],
      },
      {
        name: 'Premium Website',
        price: 'Starting from ₹7,999',
        highlighted: true,
        badge: 'MOST POPULAR',
        features: [
          'Custom luxury agency-grade design',
          'Multi-section responsive architecture',
          'Smooth animations & interactive UI',
          'Lead capture & WhatsApp conversion flow',
        ],
      },
      {
        name: 'Advanced Website',
        price: 'Starting from ₹11,999',
        features: [
          'Bespoke full-scale web experience',
          'Advanced custom components & showcase',
          'Performance & speed optimization',
          'Priority support & tailored integrations',
        ],
      },
    ],
    whatsappMessage:
      'Hello LOVEX WEBDESIGN, I am interested in Website Development services. Please share details about your packages.',
  },
  {
    id: 'video-editing',
    code: 'SERVICE 02',
    title: 'VIDEO EDITING',
    description:
      'Professional video editing to transform raw footage into engaging content for Instagram, YouTube, business promotions and social media.',
    iconName: 'film',
    packages: [
      {
        name: '5 Videos',
        price: '₹1,250',
        features: [
          'Crisp cuts, pacing & transitions',
          'Color grading & audio balancing',
          'Reels / Shorts / YouTube ready format',
        ],
      },
      {
        name: '10 Videos',
        price: '₹1,999',
        features: [
          'Consistent visual brand style',
          'Motion text & dynamic captions',
          'Optimized exports for social media',
        ],
      },
      {
        name: '15 Videos',
        price: '₹2,999',
        features: [
          'Full monthly content batch',
          'Engaging hooks & sound design',
          'Priority editing turnaround',
        ],
      },
    ],
    whatsappMessage:
      'Hello LOVEX WEBDESIGN, I would like to enquire about your Video Editing packages.',
  },
  {
    id: 'video-editing-shoot',
    code: 'SERVICE 03',
    title: 'VIDEO EDITING + SHOOT',
    description:
      'Complete video production services, including video shooting and professional editing, to create attractive promotional content for your brand.',
    iconName: 'video',
    packages: [
      {
        name: '5 Videos',
        price: '₹2,499',
        features: [
          'On-location professional video shoot',
          'Creative framing & lighting direction',
          'Complete post-production editing',
        ],
      },
      {
        name: '10 Videos',
        price: '₹4,999',
        features: [
          'Planned brand shoot session',
          'Promotional reels & product highlights',
          'Color-graded final edits ready to post',
        ],
      },
      {
        name: '15 Videos',
        price: '₹6,499',
        features: [
          'End-to-end campaign production',
          'High-impact storytelling & editing',
          'Multi-format social deliverables',
        ],
      },
    ],
    whatsappMessage:
      'Hello LOVEX WEBDESIGN, I am interested in your Video Editing + Shoot production packages.',
  },
  {
    id: 'menu-card-design',
    code: 'SERVICE 04',
    title: 'MENU CARD DESIGN',
    description:
      'Creative and professional restaurant menu designs with attractive typography, organized food categories, pricing and brand identity.',
    iconName: 'book-open',
    priceRange: '₹799 – ₹1,999',
    packages: [
      {
        name: 'Menu Card Design',
        price: '₹799 – ₹1,999',
        features: [
          'Organized food categories & pricing',
          'Luxury restaurant typography & layout',
          'Print-ready & digital PDF formats',
          'Aligned with your restaurant brand',
        ],
      },
    ],
    whatsappMessage:
      'Hello LOVEX WEBDESIGN, I need a professional Menu Card Design for my restaurant/business.',
  },
  {
    id: 'creative-templates',
    code: 'SERVICE 05',
    title: 'CREATIVE TEMPLATES',
    description:
      'Custom-designed templates for social media promotions, Instagram posts, stories, business advertisements and marketing campaigns.',
    iconName: 'layers',
    priceRange: '₹499 – ₹999',
    packages: [
      {
        name: 'Creative Templates',
        price: '₹499 – ₹999',
        features: [
          'Instagram posts & story layouts',
          'Business ad & promotional banners',
          'Consistent typography & brand palette',
          'Ready-to-publish marketing visuals',
        ],
      },
    ],
    whatsappMessage:
      'Hello LOVEX WEBDESIGN, I would like to order custom Creative Templates for my brand.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Creative Design',
    description: 'Distinctive visual aesthetics crafted to elevate your brand identity above the noise.',
  },
  {
    title: 'Modern Technology',
    description: 'Fast, responsive web architecture built with clean code and contemporary UI standards.',
  },
  {
    title: 'Professional Quality',
    description: 'Precision typography, crisp video production, and detail-oriented execution on every deliverable.',
  },
  {
    title: 'Client-Focused Solutions',
    description: 'Tailored websites and visual media engineered around your business goals and audience.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Affordable Pricing',
    description: 'Transparent, business-friendly packages without compromising agency-grade luxury or quality.',
  },
  {
    title: 'Modern and Creative Designs',
    description: 'Contemporary layouts, refined gold-and-dark visual storytelling, and bold brand presence.',
  },
  {
    title: 'Responsive Websites',
    description: 'Seamless viewing and effortless interaction across mobile phones, tablets, and desktops.',
  },
  {
    title: 'Professional Video Editing',
    description: 'Scroll-stopping reels, promotional edits, and cohesive production tailored for social growth.',
  },
  {
    title: 'Quality-Focused Work',
    description: 'Careful attention to typography, spacing, speed, and polish before anything goes live.',
  },
  {
    title: 'Client Satisfaction',
    description: 'Clear communication, dependable delivery, and direct support from concept to launch.',
  },
];

export const PORTFOLIO_PROJECT = {
  label: 'Our First Project',
  name: 'KUMARAVILAS.COM',
  value: '₹14,000',
  url: 'https://kumaravilas.com',
  location: 'Sundarapuram, Coimbatore',
  category: 'Hospitality & Restaurant Website',
  description:
    'A complete digital presence crafted for Hotel Kumara Vilas, a celebrated South Indian restaurant in Sundarapuram, Coimbatore. Designed to showcase signature dishes, heritage dining atmosphere, and effortless mobile accessibility for customers.',
  deliverables: [
    'Responsive Restaurant Website',
    'Menu & Signature Dish Showcase',
    'Mobile-First UI & Brand Styling',
    'SEO Structure & Fast Loading',
  ],
};
