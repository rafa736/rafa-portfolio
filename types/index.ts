// Core type definitions for the portfolio

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface Organization {
  name: string;
  role: string;
  year: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image?: string;
  url?: string;
}

export interface Education {
  school: string;
  degree: string;
  year: string;
  description: string;
}

export interface ContactLink {
  label: string;
  href: string;
  icon: string;
}
