"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { PROJECT_STATUS_LABELS, type Project } from "@/data/projects";
import { ProjectLinks } from "@/components/project-links";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
    const t = useTranslations("Projects");
    const detail = useTranslations("ProjectDetail");
    const locale = useLocale();
    const workDate = project.lastWorkedOn
        ? new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${project.lastWorkedOn}T00:00:00Z`))
        : project.year;
    const titleId = `project-${project.slug}`;

    return (
        <article aria-labelledby={titleId} className="project-card group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground transition-[border-color,box-shadow] duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
            <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" data-project-preview className={`relative block aspect-[16/10] max-h-56 overflow-hidden border-b border-border xl:max-h-none ${project.imageLayout === "portrait" ? "bg-[#0b0e10] xl:aspect-[135/101]" : "bg-white"}`}>
                <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${project.previewImages?.length || 1}, minmax(0, 1fr))` }}>
                    {(project.previewImages || [project.image]).map(src => (
                        <div key={src} className="relative min-w-0">
                            <Image src={src} alt="" fill sizes={project.previewImages ? "(max-width: 767px) 30vw, (max-width: 1279px) 15vw, 12vw" : "(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 46vw, 30vw"} className={project.imageLayout === "portrait" ? "object-contain" : "object-cover object-top"} />
                        </div>
                    ))}
                </div>
            </Link>
            <div className="flex flex-1 flex-col p-5 xl:p-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground xl:text-xs">
                    <span>{String(index + 1).padStart(2, "0")} / <time dateTime={project.lastWorkedOn ?? project.year}>{workDate}</time></span>
                    {project.status && <span className="rounded-full bg-secondary px-2 py-1 text-secondary-foreground">{t(PROJECT_STATUS_LABELS[project.status])}</span>}
                </div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand xl:mb-3 xl:text-xs xl:tracking-[0.16em]">{project.tags.join(" / ")}</p>
                <h3 id={titleId} className="text-xl font-semibold leading-tight tracking-tight xl:text-2xl">
                    <Link href={`/projects/${project.slug}`} className="rounded-sm transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">{project.title}</Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground xl:mt-3 xl:leading-7">{t(`${project.slug}.description`)}</p>
                <p className="mt-3 text-xs text-muted-foreground xl:mt-4">{t(`${project.slug}.role`)}</p>
                <ul aria-label={detail("techStack")} className="mt-4 flex flex-wrap gap-2 xl:mt-5">
                    {project.technologies.slice(0, 3).map(technology => <li key={technology} className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-xs text-secondary-foreground">{technology}</li>)}
                    {project.technologies.length > 3 && <li className="self-center text-xs text-muted-foreground" title={project.technologies.slice(3).join(", ")}>+{project.technologies.length - 3}</li>}
                </ul>
                <div className="mt-auto grid grid-cols-1 gap-2 pt-5 min-[400px]:grid-cols-2 xl:flex xl:flex-wrap xl:items-center xl:justify-between xl:gap-4 xl:pt-7">
                    <Link href={`/projects/${project.slug}`} aria-label={`${t("viewProject")}: ${project.title}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-brand hover:text-white dark:hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand xl:px-4 xl:text-sm">
                        {t("viewProject")}<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <ProjectLinks project={project} compact />
                </div>
            </div>
        </article>
    );
}
