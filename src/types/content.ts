/**
 * Shapes of the editable JSON in `src/content`.
 * Keep these in sync with the JSON files — the loader is typed against them.
 */

export type LinkItem = {
  label: string;
  href: string;
  handle: string;
};

export type TraceStep = {
  label: string;
  detail: string;
  timing: string;
};

export type Profile = {
  name: string;
  initials: string;
  role: string;
  discipline: string;
  intro: string;
  summary: string;
  location: string;
  availability: string;
  experienceLabel: string;
  email: string;
  phone: string;
  /** Leave empty to hide the résumé button until you add `public/resume.pdf`. */
  resumeUrl: string;
  links: LinkItem[];
  suitedFor: { title: string; detail: string }[];
  principles: { title: string; detail: string }[];
  trace: {
    method: string;
    endpoint: string;
    note: string;
    steps: TraceStep[];
  };
};

export type SkillGroup = {
  id: string;
  title: string;
  summary: string;
  /** Marks the group that best describes day-to-day work. */
  primary?: boolean;
  items: string[];
};

export type ProcessStep = {
  title: string;
  detail: string;
};

export type ExperienceRole = {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  focus: string[];
};

export type ExperienceData = {
  process: ProcessStep[];
  roles: ExperienceRole[];
};

export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  focus: string[];
};

export type EducationData = {
  entries: EducationEntry[];
};

export type ProjectMetric = {
  value: string;
  label: string;
  /** How the number was produced, so the claim stays checkable. */
  basis: string;
};

export type ProjectApproach = {
  title: string;
  detail: string;
};

export type ArchitectureLayer = {
  name: string;
  detail: string;
  items: string[];
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  summary: string;
  /** Short, factual line used on the index. */
  scope: string;
  featured: boolean;
  stack: string[];
  problem: string;
  constraints: string[];
  approach: ProjectApproach[];
  architecture: ArchitectureLayer[];
  metrics: ProjectMetric[];
  outcome: string;
};
