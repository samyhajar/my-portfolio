"use client";

import { ExternalLink, Github, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project } from "@/data/projects";
import { legalOwner } from "@/lib/legal-content";

export function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
    const t = useTranslations("ProjectDetail");
    const className = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card font-medium text-card-foreground transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${compact ? "w-full min-w-0 px-3 text-xs xl:w-auto xl:px-4 xl:text-sm" : "px-4 text-sm"}`;
    const sourceLabel = project.sourceVisibility === "private" ? t("privateRepository") : t("repository");

    return (
        <div data-project-links className={`flex flex-wrap items-center gap-2 ${compact ? "min-w-0" : ""}`}>
            {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${t("visitSite")}: ${project.title}`} className={className}>
                    <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />{t("visitSite")}
                </a>
            )}
            {project.github && (!compact || !project.demo) && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${sourceLabel}: ${project.title}`} className={className}>
                    <Github aria-hidden="true" className="h-4 w-4 shrink-0" />{sourceLabel}
                </a>
            )}
            {!project.demo && !project.github && (
                <a href={`mailto:${legalOwner.email}?subject=${encodeURIComponent(`${t("requestDemo")}: ${project.title}`)}`} aria-label={`${t("requestDemo")}: ${project.title}`} className={className}>
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />{t("requestDemo")}
                </a>
            )}
        </div>
    );
}
