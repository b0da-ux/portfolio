export type Lang = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface BiText {
  en: string;
  ar: string;
}

export type ExhibitKind = 'about' | 'project' | 'bench-ecosystem' | 'cv' | 'contact';

export interface ProjectApproachStep {
  title: BiText;
  body: BiText;
}

export interface ProjectPhoneScreen {
  src: string;
  title: BiText;
  caption: BiText;
}

export interface ProjectGalleryItem {
  src: string;
  caption: BiText;
}

export interface ProjectCarCategory {
  src: string;
  name: BiText;
  subtitle: BiText;
  price: string;
  popular?: boolean;
}

export interface Project {
  id: string;
  year: string;
  duration: BiText;
  date: BiText;
  clientOrType: BiText;
  platform: BiText;
  role: BiText;
  tools: string[];
  title: BiText;
  shortTitle: BiText;
  summary: BiText;
  plaqueNote: BiText;
  metrics: BiText[];
  cover: string;
  coverAlt: BiText;
  accentHex?: string;
  overview: BiText[];
  challenge: BiText;
  approach: ProjectApproachStep[];
  phones?: ProjectPhoneScreen[];
  cars?: ProjectCarCategory[];
  galleryTitle?: BiText;
  gallery?: ProjectGalleryItem[];
  galleryColumns?: 1 | 2 | 3 | 4;
  behanceUrl?: string;
  behanceLabel?: BiText;
  honestNote?: BiText;
}

export interface GalleryStation {
  id: string;
  indexLabel: string;
  kind: ExhibitKind;
  angleDeg: number;
  aspect: number; // width / height ratio of physical 3D frame
  title: BiText;
  shortLabel: BiText;
  categoryTag: BiText;
  duration: BiText;
  plaqueSummary: BiText;
  cursorLabel: BiText;
  artworkSrc?: string;
  proceduralArt?: 'cv-poster' | 'contact-poster';
  projectId?: string;
  accentHex: string;
}

export interface BenchAppScreen {
  id: string;
  src: string;
  tag: BiText;
  title: BiText;
  description: BiText;
}

export interface ExperienceItem {
  id: string;
  period: BiText;
  role: BiText;
  company: BiText;
  location: BiText;
  website?: string;
  caseStudyLink?: string;
  bullets: BiText[];
}

export interface EducationItem {
  id: string;
  period: BiText;
  degree: BiText;
  institution: BiText;
  verifyUrl?: string;
}

export interface CursorState {
  mode: 'default' | 'label' | 'drag' | 'pointer';
  label?: string;
}
