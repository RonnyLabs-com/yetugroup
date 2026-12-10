/**
 * Open roles shown on the Careers page. Add a role here and it appears on the jobs board,
 * with filters for team, business and location built from these entries.
 *
 * Example:
 * {
 *   id: "senior-backend-engineer",
 *   title: "Senior Backend Engineer",
 *   team: "Engineering",
 *   business: "YetuLabs",
 *   location: "Nairobi, Kenya",
 *   type: "Full-time",
 *   summary: "Build the payments and identity services every Yetu business runs on.",
 *   apply: "mailto:hello@yetugroup.com?subject=Senior%20Backend%20Engineer",
 * },
 */
export type Job = {
  id: string;
  title: string;
  team: string;
  business: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  summary: string;
  apply: string; // link to the application (form, ATS or mailto)
};

export const JOBS: Job[] = [];
