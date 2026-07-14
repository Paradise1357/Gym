export interface GymData {
  gym: GymInfo;
  hero: HeroData;
  about: AboutData;
  programs: Program[];
  trainers: Trainer[];
  pricing: PricingPlan[];
  transformations: Transformation[];
  schedule: Schedule;
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  faqs: FAQ[];
  seo: SEOData;
}

export interface GymInfo {
  name: string;
  tagline: string;
  description: string;
  founded: string;
  members: string;
  trainers: string;
  locations: string;
  logo: string;
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  mapEmbed: string;
  social: SocialLinks;
  hours: Hours;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  twitter: string;
  youtube: string;
  tiktok: string;
}

export interface Hours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

export interface HeroData {
  heading: string;
  headingAccent: string;
  subheading: string;
  backgroundImage: string;
  stats: Stat[];
}

export interface Stat {
  value: string;
  label: string;
  suffix: string;
}

export interface AboutData {
  heading: string;
  subheading: string;
  description: string;
  mission: string;
  image: string;
  features: Feature[];
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  level: string;
  category: string;
}

export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  certifications: string[];
  social: {
    instagram: string;
    twitter: string;
    linkedin: string;
  };
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  highlighted: boolean;
  badge?: string;
  features: PricingFeature[];
}

export interface Transformation {
  id: number;
  name: string;
  duration: string;
  weightLost: string;
  beforeImage: string;
  afterImage: string;
  quote: string;
}

export interface ScheduleClass {
  time: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface Schedule {
  days: string[];
  classes: ScheduleClass[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
  duration: string;
}

export interface GalleryItem {
  id: number;
  image: string;
  category: string;
  span: "small" | "medium" | "large";
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  siteUrl: string;
}
