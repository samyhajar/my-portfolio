"use client";

import type { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ProjectCard } from "./project-card";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
    const t = useTranslations("Projects");
    return (
        <section id="projects" aria-labelledby="featured-projects-title" className="relative scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
                    <div>
                        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-brand">{t("selectedWorks")} / {String(projects.length).padStart(2, "0")}</p>
                        <h2 id="featured-projects-title" className="text-4xl font-bold tracking-tighter sm:text-6xl lg:text-7xl">{t("featured")} <span className="brand-gradient">{t("projects")}</span></h2>
                    </div>
                    <Link href="/projects" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                        {t("archives")}<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
                </div>
            </div>
        </section>
    );
}
