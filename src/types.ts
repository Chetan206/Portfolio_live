export interface NavLink {
  id: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export interface Project {
  title: string;
  tag: string;
  description: string;
  points: string[];
  tech: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Education {
  degree: string;
  school: string;
  date: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  summary: string;
  typingRoles: string[];
}
