import educationData from "@/content/education.json";
import experienceData from "@/content/experience.json";
import profileData from "@/content/profile.json";
import projectsData from "@/content/projects.json";
import skillsData from "@/content/skills.json";
import type {
  EducationData,
  EducationEntry,
  ExperienceData,
  ExperienceRole,
  ProcessStep,
  Profile,
  Project,
  SkillGroup,
} from "@/types/content";

/**
 * Single entry point for site content.
 * Pages and components read from here, never from the JSON files directly,
 * so the data shape can change without touching the UI.
 */

const profile = profileData as Profile;
const projects = projectsData.projects as Project[];
const skillGroups = skillsData.groups as SkillGroup[];
const experience = experienceData as ExperienceData;
const education = educationData as EducationData;

export function getProfile(): Profile {
  return profile;
}

export function getProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} | null {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;

  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}

export function getSkillGroups(): SkillGroup[] {
  return skillGroups;
}

export function getExperience(): ExperienceRole[] {
  return experience.roles;
}

export function getProcess(): ProcessStep[] {
  return experience.process;
}

export function getEducation(): EducationEntry[] {
  return education.entries;
}
