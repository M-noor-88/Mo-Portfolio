import educationData from "@/content/education.json";
import experienceData from "@/content/experience.json";
import profileData from "@/content/profile.json";
import projectsData from "@/content/projects.json";
import skillsData from "@/content/skills.json";
import systemDesignData from "@/content/system-design.json";
import type {
  DesignTopic,
  EducationEntry,
  ExperienceRole,
  Profile,
  Project,
  SkillGroup,
} from "@/types/content";

/**
 * Single entry point for site content.
 * Pages and components read from here, never from the JSON files directly,
 * so the data shape can change without touching the UI.
 */

const profile: Profile = profileData;
const projects: Project[] = projectsData.projects;
const skillGroups: SkillGroup[] = skillsData.groups;
const roles: ExperienceRole[] = experienceData.roles;
const education: EducationEntry[] = educationData.entries;

export function getProfile(): Profile {
  return profile;
}

export function getProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The project after this one, wrapping around at the end. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

export function getDesignTopics(): DesignTopic[] {
  return systemDesignData.topics;
}

export function getSkillGroups(): SkillGroup[] {
  return skillGroups;
}

export function getExperience(): ExperienceRole[] {
  return roles;
}

export function getEducation(): EducationEntry[] {
  return education;
}
