"use client";

import { Tabs } from "radix-ui";
import { useTranslations } from "next-intl";
import type { Project } from "@/data/projects";
import { getProjectStage, PROJECT_STAGES, sortProjectsByRecent } from "@/lib/project-order";
import { ProjectCard } from "@/components/sections/project-card";

export function ProjectTabs({ projects }: { projects: Project[] }) {
    const t = useTranslations("Projects");
    const sortedProjects = sortProjectsByRecent(projects);
    const groups = {
        completed: sortedProjects.filter(project => getProjectStage(project) === "completed"),
        development: sortedProjects.filter(project => getProjectStage(project) === "development"),
    };

    return (
        <Tabs.Root defaultValue="completed" data-project-tabs>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Tabs.List aria-label={t("projectStatus")} className="inline-flex w-fit max-w-full rounded-full border border-border bg-secondary/80 p-1">
                    {PROJECT_STAGES.map(stage => (
                        <Tabs.Trigger key={stage} value={stage} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm sm:px-5 sm:text-sm">
                            {t(stage === "completed" ? "completedWork" : "developmentWork")}
                            <span className="rounded-full bg-current/10 px-1.5 py-0.5 font-mono text-[10px] tabular-nums">{groups[stage].length}</span>
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>
                <p className="font-mono text-xs text-muted-foreground">{t("latestFirst")}</p>
            </div>
            {PROJECT_STAGES.map(stage => (
                <Tabs.Content key={stage} value={stage} data-project-stage={stage} className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
                        {groups[stage].map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
                    </div>
                </Tabs.Content>
            ))}
        </Tabs.Root>
    );
}
