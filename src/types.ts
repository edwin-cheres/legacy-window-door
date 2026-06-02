export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  projectType: string;
  budget: number;
  urgency: "emergency" | "high" | "medium" | "low";
  notes?: string;
  score?: number; // Calculated lead score out of 100
  scoreTier?: "A" | "B" | "C" | "D";
  status: "new" | "contacted" | "scheduled" | "sold" | "archived";
  timestamp: string;
  aiSummary?: string; // Summary of chatbot interactions if generated
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  seoKeywords: string[];
  aiFaq: { q: string; a: string }[];
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  text: string;
  projectTag: string;
  date: string;
  avatarLetter: string;
  highlightedQuote?: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  category: "windows" | "doors" | "monster" | "all";
  location: string;
  beforeImg: string;
  afterImg: string;
  difficulty: "High" | "Extremely High" | "Standard Precision" | "Specialist Crane Required";
  weight?: string; // e.g. "500 lbs"
  specs: string[];
  description: string;
  featured: boolean;
}
