export type SculptureKey =
  | 'consultation'
  | 'preventive'
  | 'vaccination'
  | 'surgery'
  | 'diagnostics'
  | 'dental'
  | 'nutrition'
  | 'senior'
  | 'emergency';

export type JournalCategory =
  | 'Dog Health'
  | 'Cat Health'
  | 'Pet Nutrition'
  | 'Vaccination'
  | 'Preventive Healthcare'
  | 'Pet Behaviour'
  | 'Veterinary Advice';

export interface VeterinaryService {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: 'Clinical Medicine' | 'Surgical & Dental' | 'Preventive & Wellness' | 'Urgent Care';
  sculpture: SculptureKey;
  tagline: string;
  summary: string;
  duration: string;
  leadDoctorSlug: string;
  clinicalScope: string[];
  diagnosticProtocol: string;
  whatToExpect: {
    step: string;
    detail: string;
  }[];
  preparationTips: string[];
  recommendedFrequency: string;
  image?: string;
}

export interface Veterinarian {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  specialization: string;
  experienceLabel: string;
  portrait: string;
  shortBio: string;
  fullBiography: string[];
  education: string[];
  clinicalFocus: string[];
  consultationDays: string;
  philosophyQuote: string;
}

export interface FacilitySuite {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  equipmentHighlights: string[];
  image: string;
  caption: string;
}

export interface WhyChooseBlock {
  index: string;
  title: string;
  description: string;
  sculpture: SculptureKey;
}

export interface JourneyStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  detail: string;
}

export interface TestimonialStory {
  id: string;
  petParent: string;
  petName: string;
  speciesAndBreed: string;
  serviceVisited: string;
  visitMonth: string;
  image: string;
  quote: string;
  beforeSummary: string;
  outcomeSummary: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: JournalCategory;
  readingTime: string;
  publishedDate: string;
  authorName: string;
  authorRole: string;
  authorSlug: string;
  heroImage: string;
  figureCaption: string;
  excerpt: string;
  marginNote: string;
  bodyParagraphs: string[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  category: 'Appointments & Visits' | 'Medical & Diagnostics' | 'Surgery & Recovery' | 'Billing & Urgent Care';
  question: string;
  answer: string;
}
