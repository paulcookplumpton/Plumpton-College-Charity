
import { Milestone, NewsItem, Trustee, CaseStudy } from './types';

export const MILESTONES: Milestone[] = [
  { 
    year: '1982', 
    institution: 'Founding of the Charitable Foundation.', 
    charitable: 'Officially registered as a charity (No. 284719) on 19 May 1982, tied to the legacy of benefactor Oswald Thomas Norris.' 
  },
  { 
    year: '2009', 
    institution: 'Royal Patronage Begins.', 
    charitable: 'Her Majesty Queen Camilla becomes Patron, bringing national profile to the foundation’s mission.' 
  },
  { 
    year: '2014', 
    institution: 'Royal Visit to Campus.', 
    charitable: 'Patron tour of the Wine Studies Centre, highlighting the Foundation’s role in supporting student endeavors.' 
  },
  { 
    year: '2023', 
    institution: 'Charity of the Year Honour.', 
    charitable: 'Selected as the South of England Agricultural Society’s Charity of the Year, boosting regional awareness.' 
  },
  { 
    year: '2024', 
    institution: 'Queen’s Anniversary Prize.', 
    charitable: 'Shared in the celebration of the highest national honour in education for excellence in wine education.' 
  },
  { 
    year: '2026', 
    institution: 'Centenary of the First Student Intake.', 
    charitable: 'Major fundraising campaigns planned to secure resources for the next century of student support.' 
  }
];

export const TRUSTEES: Trustee[] = [
  { 
    name: 'Dr. Stan Stanier', 
    role: 'Chair of Trustees', 
    description: 'Robert A. Stanier assumed the role around 2020, leading the Foundation’s recent expansion in outreach.' 
  },
  { 
    name: 'Jeremy Kerswell', 
    role: 'Plumpton College Principal', 
    description: 'Serving ex officio since 2015, ensuring the Foundation remains aligned with student welfare priorities.' 
  },
  { 
    name: 'David Evans', 
    role: 'Trustee', 
    description: 'Brings expertise from the land-based industry to ensure robust oversight of charitable activities.' 
  },
  { 
    name: 'Christine Howe', 
    role: 'Trustee', 
    description: 'Dedicated to community engagement and supporting students from all backgrounds.' 
  },
  { 
    name: 'Howard Wood', 
    role: 'Trustee', 
    description: 'Focuses on the financial sustainability of the foundation’s bursary programmes.' 
  },
  { 
    name: 'Desmond Lambert', 
    role: 'Trustee', 
    description: 'Long-standing supporter of agricultural education and student success.' 
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    student: 'Overcoming Travel Barriers',
    situation: 'A student living in a remote rural area with limited public transport faced dropping out due to commuting costs.',
    support: 'Travel Bursary (Bus Pass & Fuel).',
    outcome: 'Distance is no longer an impediment; the student maintains 100% attendance.'
  },
  {
    student: 'Support During Crisis',
    situation: 'A student faced a sudden family crisis and needed a safe environment to stay and continue their studies.',
    support: 'Short-term On-site Housing & Food.',
    outcome: 'The student remained in a stable environment and successfully completed their academic year.'
  },
  {
    student: 'Equipping for Success',
    situation: 'A student in the hands-on agriculture course could not afford the required safety gear and specialized kits.',
    support: 'Course Materials Grant.',
    outcome: 'Supplied with essential textbooks and PPE, allowing them to pursue their professional passion.'
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    title: 'Recognized as Charity of the Year 2023',
    date: 'March 15, 2024',
    summary: 'The South of England Agricultural Society honoured our commitment to removing educational barriers.',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Royal Support Retained',
    date: 'February 10, 2024',
    summary: 'We are honoured to announce that Her Majesty Queen Camilla has graciously retained her patronage.',
    image: 'https://images.unsplash.com/photo-1517486808906-6ad7e063d3f9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Laptops for Remote Learning',
    date: 'January 05, 2024',
    summary: 'The Foundation has ramped up digital inclusion support, providing laptops for students in need.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
  }
];
