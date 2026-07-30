export type Service = {
  id: string;
  title: string;
  description: string;
  includes: string[];
};

export type ProjectCategory = "bizness" | "landing" | "e-veikals" | "redizains";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  industry: string;
  summary: string;
  stack: string[];
  result: string;
  url?: string;
  accent: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type SiteType = "landing" | "bizness" | "e-veikals" | "redizains";
