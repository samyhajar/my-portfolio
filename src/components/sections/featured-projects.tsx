"use client";

import type { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ProjectTabs } from "@/components/project-tabs";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
    const t = useTranslations("Projects");
    return (
        <section id="projects" aria-labelledby="featured-projects-title" className="relative scroll-mt-6 px-4 py-12 sm:px-6 md:py-20 xl:scroll-mt-28 xl:py-28">
            <div className="mx-auto max-w-7xl">
                <div className="mb-6 flex flex-col justify-between gap-5 sm:mb-8 md:flex-row md:items-end xl:mb-14">
                    <div>
                        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-brand">{t("selectedWorks")} / {String(projects.length).padStart(2, "0")}</p>
                        <h2 id="featured-projects-title" className="text-4xl font-bold tracking-tighter sm:text-6xl lg:text-7xl">{t("featured")} <span className="brand-gradient">{t("projects")}</span></h2>
                    </div>
                    <Link href="/projects" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                        {t("archives")}<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>
                <ProjectTabs projects={projects} />
            </div>
        </section>
    );
}
