import { projects } from "@/data/projects";
import { ProjectGallery } from "@/components/ui/project-gallery";
import { getTranslations } from "next-intl/server";

interface ProjectsPageProps {
    params: Promise<{ locale: string }>;
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Archives" });

    return (
        <main className="min-h-screen">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 pb-8 pt-14 sm:px-6 sm:pt-16 md:pt-20 xl:pb-14 xl:pt-44">
                <div className="max-w-4xl">
                    <p className="text-sm font-bold tracking-widest text-neutral-500 uppercase mb-4">{t("badge")}</p>
                    <h1 className="mb-5 break-words text-[clamp(2.25rem,11vw,3.75rem)] font-bold tracking-tighter text-neutral-900 dark:text-white sm:text-6xl md:text-7xl xl:mb-8 xl:text-9xl">
                        {t("title")} <br />
                        <span className="brand-gradient pr-2">{t("subtitle")}</span>
                    </h1>
                    <p className="max-w-2xl text-base font-light leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg xl:text-xl">
                        {t("description")}
                    </p>
                </div>
            </div>

            {/* Gallery Section */}
            <ProjectGallery projects={projects} />
        </main>
    );
}
