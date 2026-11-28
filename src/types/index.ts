export interface SpaceCategory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  description: string;
  gallery: {
    url: string;
    caption: string;
    aspectRatio?: string;
  }[];
}

export type DesignStyle = 
  | 'Minimalist'
  | 'Contemporary'
  | 'Contemporary Luxury'
  | 'Modern Luxury'
  | 'Classic'
  | 'Classic Neoclassical'
  | 'Scandinavian'
  | 'Modern Traditional'
  | 'Industrial Chic';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  style: DesignStyle;
  tagline: string;
  coverImage: string;
  description: string;
  locationTag?: string;
  instagramReelUrl?: string;
  overview: {
    spaceType: string;
    palette: string;
    materials: string;
    features: string[];
  };
  gallery: {
    url: string;
    caption: string;
    aspectRatio?: string;
  }[];
}

export interface PortfolioWorkItem {
  id: string;
  title: string;
  category: string;
  style: string;
  imageUrl: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  locationTag?: string;
  instagramReelUrl?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface SiteConfiguration {
  company: {
    name: string;
    brandTagline: string;
    legalName: string;
    shortIntro: string;
    storyParagraphs: string[];
    noteOnClientData: string;
  };
  contact: {
    phoneDisplay: string;
    phoneRaw: string;
    whatsappNumber: string; // International format without + (e.g. 919876543210)
    email: string;
    address: {
      line1: string;
      cityState: string;
      country: string;
      note: string;
    };
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  social: {
    instagram: string;
    instagramHandle: string;
    youtube?: string;
  };
  whyChooseUs: WhyChooseItem[];
  categories: SpaceCategory[];
  projects: ProjectItem[];
  ourWork: PortfolioWorkItem[];
  instagramShowcase: {
    id: string;
    imageUrl: string;
    postUrl: string;
    caption: string;
  }[];
}
