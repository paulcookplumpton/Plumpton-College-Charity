
export interface Milestone {
  year: string;
  institution: string;
  charitable: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
}

export interface Trustee {
  name: string;
  role: string;
  description: string;
  image?: string;
}

export interface CaseStudy {
  student: string;
  situation: string;
  support: string;
  outcome: string;
}
