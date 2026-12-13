"use client";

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

const sections = ["home", "projects", "contact"] as const;

export function Navigation() {
    const t = useTranslations("Navigation");
    const locale = useLocale();
    const pathname = usePathname();
    const lenis = useLenis();
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("home");
    const links = sections.map(id => ({ id, label: t(id) }));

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
                if (lenis) lenis.scrollTo(element, { offset: -64 });
                else element.scrollIntoView();
            }
        }
    };

    return (
        <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-border bg-background px-5 sm:px-8 xl:px-12">
            <div className="mx-auto flex h-16 max-w-[1540px] items-center justify-between gap-4">
                <Link href="/" className="flex min-h-11 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                    <span aria-hidden="true" className="logo-mark h-6 w-7" />
                    <span className="font-display text-lg font-medium">Samy Hajar</span>
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    {links.map(link => {
                        const active = pathname === "/" && activeSection === link.id;
                        return <a key={link.id} href={`/${locale}/#${link.id}`} onClick={event => navigate(event, link.id)} aria-current={active ? "location" : undefined} className={`rounded-sm py-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{link.label}</a>;
                    })}
                </div>

                <div className="flex items-center gap-1 sm:gap-3">
                    <LiveVisitorCounter variant="header" />
                    <LanguageSwitcher />
                    <ThemeToggle />
                    <div className="hidden md:block"><ContactModal><Button className="ml-2 h-10 px-5">{t("bookCall")}</Button></ContactModal></div>
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild><Button variant="ghost" size="icon" className="h-11 w-11 md:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></Button></SheetTrigger>
                        <SheetContent aria-describedby={undefined} className="z-50 items-center justify-center bg-background/95 backdrop-blur-xl" side="right">
                            <SheetTitle className="sr-only">{t("home")}</SheetTitle>
                            <div className="flex flex-col items-center gap-6">
                                {links.map(link => <a key={link.id} href={`/${locale}/#${link.id}`} onClick={event => navigate(event, link.id)} className="rounded-sm py-2 text-3xl font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-ring">{link.label}</a>)}
                                <ContactModal><Button size="lg" className="mt-4 h-12 px-6">{t("bookCall")}</Button></ContactModal>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
