export interface Lead {
  businessName: string;
  category: string;
  country: string;
  province: string;
  city: string;
  area: string;
  address: string;
  phone: string | null;
  website: string | null;
  email?: string | null;
  socialLinks?: string[];
  opportunityScore: number;
  status: 'Unverified' | 'Verified' | 'Not found';
  source: string;
  lat?: number;
  lon?: number;
  googleRating?: number;
  googleReviews?: number;
}

export interface SearchQuery {
  country: string;
  province: string;
  city: string;
  area?: string;
  niche: string;
}

export interface LeadProvider {
  name: string;
  search(query: SearchQuery): Promise<Lead[]>;
}
