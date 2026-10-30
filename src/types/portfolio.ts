export interface ProfileData {
  initials: string;
  name: string;
  role: string;
  headline: {
    line1: string;
    highlight: string;
    line2: string;
    line3: string;
  };
  summary: string;
  location?: string;
  availability?: string;
  cvUrl: string;
  profileImage?: string;
  codeSnippet: {
    developerName: string;
    role: string;
    focus: string[];
    goal: string;
    statusNote: string[];
  };
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    whatsapp: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  startDate: string; // e.g. "December 2023" or "2023-12"
  endDate: string | null; // e.g. "Present" or null
  duration?: string; // e.g. "10 months"
  current?: boolean;
  employmentType?: string;
  location?: string;
  description?: string;
  highlights: string[];
  technologies?: string[];
  organizationUrl?: string;
  categoryIcon: 'building' | 'university' | 'users' | 'briefcase';
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  role: string;
  technologies: string[];
  categoryTags: string[];
  category: string;
  youtubeUrl?: string;
  youtubeVideoId?: string;
  thumbnail?: string;
  repositoryUrl?: string;
  liveUrl?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  featured?: boolean;
  isGithub?: boolean;
}

export interface TechnologyItem {
  id: string;
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'DevOps' | 'Database';
  iconSvg?: string;
  url?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl?: string;
  credentialId?: string;
  badgeType?: 'aws' | 'gcp' | 'default';
  logoImage?: string;
  certificateImage?: string;
  certificatePdf?: string;
}

export interface ContactData {
  email: string;
  whatsappNumber: string;
  whatsappMessage: string;
  emailSubject?: string;
  emailBody?: string;
  linkedinUrl: string;
  githubUrl: string;
  description: string;
}

export interface OrganizationPhoto {
  id: string;
  url: string;
  title: string;
  caption: string;
  date?: string;
}

export interface OrganizationItem {
  id: string;
  name: string;
  abbreviation: string;
  role: string;
  period: string;
  durationSummary?: string;
  type: string;
  description: string;
  coverImage: string;
  highlights: string[];
  photos: OrganizationPhoto[];
  tags: string[];
}
