"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { PROJECT_STATUS_LABELS, type Project } from "@/data/projects";
import { ProjectLinks } from "@/components/project-links";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
    const t = useTranslations("Projects");
    const detail = useTranslations("ProjectDetail");
    const titleId = `project-${project.slug}`;

    return (
        <article aria-labelledby={titleId} className="project-card group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground transition-[border-color,box-shadow] duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
            <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className={`relative block overflow-hidden border-b border-border bg-white ${project.imageLayout === "portrait" ? "aspect-[135/101]" : "aspect-[16/10]"}`}>
                <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${project.previewImages?.length || 1}, minmax(0, 1fr))` }}>
                    {(project.previewImages || [project.image]).map(src => (
                        <div key={src} className="relative min-w-0">
                            <Image src={src} alt="" fill sizes={project.previewImages ? "(max-width: 639px) 30vw, 12vw" : "(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 46vw, 30vw"} className={project.imageLayout === "portrait" ? "object-contain" : "object-cover object-top"} />
                        </div>
                    ))}
                </div>
            </Link>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
                    <span>{String(index + 1).padStart(2, "0")} / {project.year}</span>
                    {project.status && <span className="rounded-full bg-secondary px-2 py-1 text-secondary-foreground">{t(PROJECT_STATUS_LABELS[project.status])}</span>}
                </div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand">{project.tags.join(" / ")}</p>
                <h3 id={titleId} className="text-2xl font-semibold leading-tight tracking-tight">
                    <Link href={`/projects/${project.slug}`} className="rounded-sm transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">{project.title}</Link>
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{t(`${project.slug}.description`)}</p>
                <p className="mt-4 text-xs text-muted-foreground">{t(`${project.slug}.role`)}</p>
                <ul aria-label={detail("techStack")} className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map(technology => <li key={technology} className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-xs text-secondary-foreground">{technology}</li>)}
                    {project.technologies.length > 4 && <li className="self-center text-xs text-muted-foreground" title={project.technologies.slice(4).join(", ")}>+{project.technologies.length - 4}</li>}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                    <Link href={`/projects/${project.slug}`} aria-label={`${t("viewProject")}: ${project.title}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-brand hover:text-white dark:hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                        {t("viewProject")}<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <ProjectLinks project={project} compact />
                </div>
            </div>
        </article>
    );
}
