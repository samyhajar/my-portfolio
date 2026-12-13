"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import type { Project } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger, SplitText);

const linkClass = "group inline-flex min-h-11 items-center gap-2 rounded-sm text-[0.95rem] font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

// One of the four lead projects: a large screenshot that opens as it scrolls in, with the track number and credits under it.
export function LeadProject({ project, track, image, first = false }: { project: Project; track: string; image: string; first?: boolean }) {
    const root = useRef<HTMLElement>(null);
    const t = useTranslations("Projects");
    const href = `/projects/${project.slug}`;

    useEffect(() => {
        const frameHeight = () => root.current?.querySelector(".lead-frame")?.clientHeight ?? 0;
        const imageHeight = () => root.current?.querySelector(".lead-img")?.clientHeight ?? 0;
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // The frame starts narrow (same value as .lead-frame in globals.css, so nothing jumps) and opens to full width.
            gsap.fromTo(".lead-frame", { clipPath: "inset(0% 12% 0% 12% round 12px)" }, {
                clipPath: "inset(0% 0% 0% 0% round 12px)",
                ease: "none",
                scrollTrigger: { trigger: ".lead-frame", start: "clamp(top bottom)", end: "top 28%", scrub: true },
            });
            SplitText.create(".lead-title", {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                onSplit: self => gsap.from(self.lines, {
                    yPercent: 105,
                    duration: 0.9,
                    ease: "expo.out",
                    stagger: 0.08,
                    scrollTrigger: { trigger: ".lead-title", start: "top 92%", once: true },
                }),
            });
        }, root);
        // The capture is taller than its frame and scrolls inside it as the page moves, as if you were browsing the site.
        // Mouse devices only: on touch the scroll runs ahead of the script and it would judder.
        mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
            gsap.to(".lead-img", {
                y: () => frameHeight() - imageHeight(),
                ease: "none",
                scrollTrigger: { trigger: ".lead-frame", start: "clamp(top bottom)", end: "bottom top", scrub: true, invalidateOnRefresh: true },
            });
        }, root);
        return () => mm.revert();
    }, []);

    return (
        <section ref={root} aria-labelledby={`${project.slug}-title`} className={`relative z-10 px-5 pb-12 sm:px-8 sm:pb-16 xl:px-12 ${first ? "-mt-[14svh]" : ""}`}>
            <div className="mx-auto max-w-[1540px]">
                {/* The frame is a mouse shortcut to the case study; the text link below is the one for keyboard and screen readers. */}
                <Link href={href} tabIndex={-1} aria-hidden="true" className={`block ${first ? "rise" : ""}`} style={first ? { "--d": "0.5s" } as React.CSSProperties : undefined}>
                    <div className="lead-frame relative aspect-[4/3] overflow-clip sm:aspect-[5/3] rounded-xl bg-card">
                        <Image src={image} alt="" width={1600} height={1200} sizes="(min-width: 1540px) 1540px, 100vw" loading={first ? "eager" : "lazy"} className="lead-img h-auto w-full" />
                    </div>
                </Link>

                <div className="mt-8 grid gap-x-8 gap-y-6 sm:mt-10 lg:grid-cols-12">
                    <p className="font-mono text-sm text-muted-foreground lg:col-span-2 lg:pt-3">{track}<span className="mx-2">·</span>{project.year}</p>
                    <div className="lg:col-span-7">
                        <h2 id={`${project.slug}-title`} className="lead-title font-display text-[clamp(2rem,5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">{project.title}</h2>
                        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">{t(`${project.slug}.description`)}</p>
                        <p className="mt-5 font-mono text-sm text-muted-foreground">{t(`${project.slug}.role`)}<span className="mx-2">·</span>{project.technologies.slice(0, 3).join(", ")}</p>
                    </div>
                    <div className="flex flex-wrap gap-x-8 gap-y-2 lg:col-span-3 lg:flex-col lg:items-end lg:pt-2">
                        <Link href={href} className={linkClass}>{t("caseStudy")}<ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" /></Link>
                        {project.demo && (
                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>{t("liveSite")}<ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
