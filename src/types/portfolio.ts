export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'certifications'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface ProjectFeature {
  label: string;
  planned?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  isFeaturedMain?: boolean;
  isTeamProject?: boolean;
  shortDescription: string;
  problemStatement: string;
  objective: string;
  featuresTitle: string;
  features: ProjectFeature[];
  technologies: string[];
  individualContributions: string[];
  contributionNote?: string;
  technicalNote?: string;
  editableFieldsNote?: string;
  imageUrl: string;
  imageAlt: string;
  imagePlaceholderHint: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  iconKey:
    | 'code'
    | 'brain'
    | 'cpu'
    | 'layers'
    | 'layout'
    | 'server'
    | 'database'
    | 'wrench';
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  periodPlaceholder: string;
  responsibilities: string[];
  relatedProjects: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  grade: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  tag: string;
  editableNote: string;
}

export interface ContactLinks {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  roleLine: string;
  location: string;
  profileImageUrl: string;
  profileImageAlt: string;
  aboutParagraphs: string[];
  interests: string[];
  contactMessage: string;
  links: ContactLinks;
}
