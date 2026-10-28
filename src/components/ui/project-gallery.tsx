import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/sections/project-card";

export function ProjectGallery({ projects }: { projects: Project[] }) {
    return (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pb-24 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
            {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
    );
}
