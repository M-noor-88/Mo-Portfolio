/**
 * Shapes of the editable JSON in `src/content`.
 * Keep these in sync with the JSON files; the loader is typed against them.
 */

export type LinkItem = { label: string; href: string };

export type TitledText = { title: string; detail: string };

export type Profile = {
  name: string;
  role: string;
  intro: string;
  summary: string;
  location: string;
  workMode: string;
  availability: string;
  email: string;
  phone: string;
  /** Leave empty to hide the CV button until you add a PDF to `public/`. */
  resumeUrl: string;
  links: LinkItem[];
  principles: TitledText[];
};

/** A design problem, how it was solved, and the project that shows it. */
export type DesignTopic = TitledText & { source: string; href: string };

export type SkillGroup = { title: string; items: string[] };

export type ExperienceRole = {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
};

export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  summary: string;
};

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type GalleryImage = ProjectImage & {
  caption: string;
  /** Spans both gallery columns. */
  wide?: boolean;
};

export type FlowRow = { name: string; steps: string[] };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  repoUrl: string;
  /** One sentence, used on the home page and as the case-study lead. */
  summary: string;
  problem: string;
  delivered: string;
  role: string;
  metrics: { value: string; label: string }[];
  /** Main screenshot. A project without one shows `flow` in its place. */
  cover?: ProjectImage;
  flow?: FlowRow[];
  gallery: GalleryImage[];
  decisions: TitledText[];
  architecture: { src: string; alt: string };
  stack: string[];
};
