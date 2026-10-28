"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { Menu } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ui/contact-modal";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLenis } from "@/components/smooth-scroll";
import { LanguageSwitcher } from "./language-switcher";
import { LiveVisitorCounter } from "./live-visitor-counter";

const sections = ["home", "projects", "skills", "contact"] as const;

export function Navigation() {
    const t = useTranslations("Navigation");
    const locale = useLocale();
    const pathname = usePathname();
    const lenis = useLenis();
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("home");
    const links = sections.map(id => ({ id, label: t(id === "skills" ? "about" : id) }));

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
        }, { rootMargin: "-30% 0px -30% 0px" });
        for (const id of sections) {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        }
        return () => observer.disconnect();
    }, [pathname]);

    const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
        setIsOpen(false);
        if (pathname === "/") {
            const element = document.getElementById(id);
            if (element) {
                event.preventDefault();
                if (lenis) lenis.scrollTo(element, { offset: -100 });
                else element.scrollIntoView();
            }
        }
    };

    return (
        <nav aria-label="Main navigation" className="pointer-events-none fixed inset-x-0 top-6 z-50 px-4 sm:px-8">
            <div className="pointer-events-auto mx-auto flex h-20 max-w-[1540px] items-center justify-between gap-3 rounded-full bg-white/90 px-2 shadow-sm backdrop-blur-xl dark:bg-neutral-950/90 lg:rounded-none lg:bg-transparent lg:px-0 lg:shadow-none lg:backdrop-blur-none lg:dark:bg-transparent">
                <Link href="/" aria-label="Samy Hajar" className="group flex h-12 w-12 shrink-0 items-center overflow-hidden whitespace-nowrap rounded-sm transition-[width] duration-300 hover:w-44 focus-visible:w-44 focus-visible:outline-2 focus-visible:outline-brand lg:h-14 lg:w-14 lg:hover:w-52 lg:focus-visible:w-52">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center lg:h-14 lg:w-14">
                        <Image src="/logo-mark.png" width={195} height={174} alt="SH logo" className="h-auto w-10 lg:w-12" priority />
                    </span>
                    <span className="pl-2 text-sm font-semibold tracking-widest opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:text-base">Samy Hajar</span>
                </Link>

                <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-brand/15 bg-white/80 p-2 shadow-lg shadow-brand/10 backdrop-blur-xl dark:bg-neutral-950/85 lg:flex">
                    {links.map(link => {
                        const active = pathname === "/" && activeSection === link.id;
                        return <a key={link.id} href={`/${locale}/#${link.id}`} onClick={event => navigate(event, link.id)} aria-current={active ? "location" : undefined} className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand lg:px-6 lg:py-3 lg:text-base ${active ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950" : "text-neutral-700 hover:text-brand dark:text-neutral-300 dark:hover:text-brand"}`}>{link.label}</a>;
                    })}
                </div>

                <div className="flex items-center gap-1 sm:gap-3">
                    <LiveVisitorCounter variant="header" />
                    <LanguageSwitcher />
                    <ThemeToggle />
                    <div className="hidden xl:block"><ContactModal><Button className="rounded-full px-6">{t("bookCall")}</Button></ContactModal></div>
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild><Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></Button></SheetTrigger>
                        <SheetContent aria-describedby={undefined} className="z-50 items-center justify-center bg-background/95 backdrop-blur-xl" side="right">
                            <SheetTitle className="sr-only">{t("home")}</SheetTitle>
                            <div className="flex flex-col items-center gap-6">
                                {links.map(link => <a key={link.id} href={`/${locale}/#${link.id}`} onClick={event => navigate(event, link.id)} className="rounded-sm py-2 text-3xl font-semibold tracking-tight hover:text-brand focus-visible:outline-2 focus-visible:outline-brand">{link.label}</a>)}
                                <ContactModal><Button size="lg" className="mt-4 rounded-full">{t("bookCall")}</Button></ContactModal>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
