import type { Project } from "@/data/projects";

export const PROJECT_STAGES = ["completed", "development"] as const;
export type ProjectStage = typeof PROJECT_STAGES[number];

export function getProjectStage(project: Project): ProjectStage {
    return project.status && project.status !== "released" && project.status !== "past-work" ? "development" : "completed";
}

export function sortProjectsByRecent(projects: Project[]): Project[] {
    return [...projects].sort((a, b) =>
        (b.lastWorkedOn ?? `${b.year}-01-01`).localeCompare(a.lastWorkedOn ?? `${a.year}-01-01`)
    );
}
