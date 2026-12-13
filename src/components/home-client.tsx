"use client";

import { Project } from "@/data/projects";
import { ContactModal } from "@/components/ui/contact-modal";
import { Button } from "@/components/ui/button";
import { useLocale, useTranslations } from "next-intl";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { LeadProject } from "@/components/sections/lead-project";
import { getProjectStage, sortProjectsByRecent } from "@/lib/project-order";

export function HomeClient({ featuredProjects }: { featuredProjects: Project[] }) {
    const t = useTranslations("Contact");
    const locale = useLocale();
    const resumePath = `/${locale}/resume`;
    const nowBuilding = sortProjectsByRecent(featuredProjects.filter(project => getProjectStage(project) === "development"))[0];
    const werkzeugkiste = featuredProjects.find(project => project.slug === "werkzeugkiste");

    return (
        <>
            <Hero nowBuilding={nowBuilding} />

            {werkzeugkiste && <LeadProject project={werkzeugkiste} track="A1" image="/projects/werkzeugkiste-lead.jpg" first />}

            {/* Featured Projects Section */}
            <FeaturedProjects projects={featuredProjects} />

            {/* Contact Section */}
            <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                        {t("title")}
                    </h2>
                    <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 px-4">
                        {t("description")}
                    </p>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
                        <ContactModal>
                            <Button size="lg" className="w-full sm:w-auto">
                                {t("getInTouch")}
                            </Button>
                        </ContactModal>
                        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                            <a href={resumePath} target="_blank" rel="noopener noreferrer">
                                {t("downloadResume")}
                            </a>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
