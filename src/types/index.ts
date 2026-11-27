export type Language = 'en' | 'hi';

export type ServiceCategory = 'All' | 'Planning' | 'Architecture' | 'Construction' | 'Interior' | 'Engineering';

export interface ServiceItem {
  id: string;
  title: string;
  titleHi: string;
  category: string;
  priceStarting: string;
  shortDesc: string;
  shortDescHi: string;
  specs: string[];
  popular?: boolean;
}

export type ProjectCategory = 
  | 'All'
  | 'Residential Buildings'
  | 'Commercial Buildings'
  | 'Interior Design'
  | '3D Front Elevations'
  | 'Construction Progress'
  | 'RCC and Structural Work'
  | 'Renovation and Demolition';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  description: string;
  imageUrl: string;
  videoUrl?: string | null;
  completionStatus: 'Completed' | 'Under Construction' | 'Planning Stage';
  isDemo: boolean;
  areaSqFt?: number;
  year?: string;
}

export interface CustomerEnquiry {
  id: string;
  customerName: string;
  mobileNumber: string;
  whatsappNumber: string;
  cityLocation: string;
  propertyType: string;
  plotDimensions: string;
  requiredServices: string[];
  constructionBudget: string;
  preferredSiteDate?: string;
  additionalRequirements?: string;
  plotImage?: string | null;
  createdAt: string;
  isReviewed: boolean;
  notes?: string;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface SiteVisitBookingItem {
  id: string;
  customerName: string;
  mobileNumber: string;
  whatsappNumber: string;
  projectLocation: string;
  landmark?: string;
  preferredDate: string;
  preferredTime: string;
  workDescription: string;
  status: BookingStatus;
  adminRemarks?: string;
  createdAt: string;
}

export interface QualityRateConfig {
  rate: number;
  title: string;
  summary: string;
  inclusions: string[];
  exclusions: string[];
}

export interface RatesConfig {
  WITH_MATERIAL: {
    BASIC: QualityRateConfig;
    STANDARD: QualityRateConfig;
    PREMIUM: QualityRateConfig;
  };
  LABOUR_ONLY: {
    BASIC: QualityRateConfig;
    STANDARD: QualityRateConfig;
    PREMIUM: QualityRateConfig;
  };
}

export interface ConstructionVideo {
  id: string;
  title: string;
  category: string;
  youtubeId: string;
  thumbnail: string;
  duration?: string;
  date?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CompanySettings {
  companyName: string;
  tagline: string;
  founder: string;
  designation: string;
  phone: string;
  whatsappNumber: string;
  whatsappRaw: string;
  email: string;
  officeAddress: string;
  serviceArea: string;
  googleMapsUrl: string;
  youtubeHandle: string;
  youtubeUrl: string;
  instagramUrl: string;
  facebookUrl: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  text: string;
  active: boolean;
  validUntil?: string;
}
