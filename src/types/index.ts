export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  imageUrl: string;
  territory?: string;
  readTime: string;
}

export interface Business {
  id: string;
  name: string;
  slug: string;
  category: string;
  location: string;
  territory: string;
  description: string;
  imageUrl: string;
  gallery?: string[];
  services?: string[];
  hours?: Record<string, string>;
  phone?: string;
  website?: string;
  isPremium: boolean;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  territory: string;
  category: string;
  description: string;
  organizer: string;
  imageUrl: string;
}

export interface Territory {
  slug: string;
  name: string;
  description: string;
  imageUrl: string;
  businessCount: number;
  eventCount: number;
}

export interface Announcement {
  id: string;
  title: string;
  slug: string;
  category: string;
  territory: string;
  description: string;
  date: string;
  imageUrl: string;
}

export interface FAQ {
  question: string;
  answer: string;
}