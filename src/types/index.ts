export interface Project {
  id: number;
  title: string;
  description: string;
  stack: string[];
  emoji: string;
  featured: boolean;
  liveUrl: string;
  codeUrl: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  pdfUrl: string;
}

export interface CertGroup {
  label: string;
  items: Certification[];
}

export interface Event {
  title: string;
  year: string;
  location: string;
  role: string;
  description: string;
  highlights: string[];
  paperUrl: string;
  presentationUrl: string;
}