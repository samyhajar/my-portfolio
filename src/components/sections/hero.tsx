"use client";

import { Fragment, type CSSProperties, type MouseEvent } from "react";
import { ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ui/contact-modal";
import { GrooveCanvas } from "@/components/ui/groove-canvas";
import { useLenis } from "@/components/smooth-scroll";
import type { Project } from "@/data/projects";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

// Every letter gets its place in the stagger; the words are the masks they rise out of (styles in globals.css).
function Letters({ text, from }: { text: string; from: number }) {
    const words = text.split(" ");
    return words.map((word, w) => {
        const before = from + words.slice(0, w).join("").length;
        return (
            <Fragment key={w}>
                <span className="word">
                    {Array.from(word, (letter, l) => <span key={l} className="char" style={{ "--i": before + l } as CSSProperties}>{letter}</span>)}
                </span>{" "}
            </Fragment>
        );
    });
}

export function Hero({ nowBuilding }: { nowBuilding?: Project }) {
    const t = useTranslations("Hero");
    const lenis = useLenis();
    const hook = t("hook");
    const headline = t("headline");

    const scrollToWork = (event: MouseEvent) => {
        event.preventDefault();
        if (lenis) lenis.scrollTo("#projects", { offset: -64 });
        else document.getElementById("projects")?.scrollIntoView();
    };

    return (
        // "dark" keeps the hero on the record in the light theme too.
        <section id="home" className="hero dark relative isolate overflow-clip text-foreground">
            <GrooveCanvas />
            <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1540px] flex-col px-5 pb-[calc(14svh+2.5rem)] pt-10 sm:px-8 sm:pt-14 xl:px-12">
                <p className="rise font-mono text-sm text-muted-foreground">{t("role")} · {t("location")}</p>

                <h1 aria-label={`${hook} ${headline}`} className="hero-h1 mt-6 font-display text-[clamp(2rem,10.2vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.02em] sm:mt-8 sm:text-[clamp(3.25rem,6.4vw,7rem)]">
                    <span aria-hidden="true" className="text-muted-foreground"><Letters text={hook} from={0} /></span>
                    <span aria-hidden="true"><Letters text={headline} from={hook.replace(/ /g, "").length} /></span>
                </h1>

                <div className="mt-auto grid gap-8 pt-12 lg:grid-cols-12 lg:items-end">
                    <p className="rise max-w-[54ch] leading-relaxed text-muted-foreground lg:col-span-5" style={delay(1.1)}>{t("description")}</p>
                    <div className="rise flex flex-wrap items-center gap-x-8 gap-y-5 lg:col-span-7 lg:justify-end" style={delay(1.25)}>
                        {nowBuilding && (
                            <Link href={`/projects/${nowBuilding.slug}`} className="group inline-flex min-h-11 items-center gap-3 rounded-sm font-mono text-sm text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                                <span aria-hidden="true" className="rec-light size-2 rounded-full bg-rec" style={delay(1.9)} />
                                <span>{t("nowBuilding")} <span className="text-foreground underline-offset-4 group-hover:underline">{nowBuilding.title}</span></span>
                            </Link>
                        )}
                        <div className="flex flex-wrap gap-3">
                            <Button asChild size="lg" className="h-12 px-6 text-[0.95rem]">
                                <a href="#projects" onClick={scrollToWork}>{t("viewProjects")}<ArrowDown aria-hidden="true" /></a>
                            </Button>
                            {/* From md up the header already carries this button. */}
                            <ContactModal>
                                <Button variant="outline" size="lg" className="h-12 px-6 text-[0.95rem] md:hidden">{t("bookCall")}</Button>
                            </ContactModal>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
