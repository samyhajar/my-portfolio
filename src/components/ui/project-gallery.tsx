import type { Project } from "@/data/projects";
import { ProjectTabs } from "@/components/project-tabs";

export function ProjectGallery({ projects }: { projects: Project[] }) {
    return (
        <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
            <ProjectTabs projects={projects} />
        </div>
    );
}
