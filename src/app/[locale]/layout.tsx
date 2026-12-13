import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}
import { Besley, Geist_Mono, Libre_Franklin } from "next/font/google";
import "./globals.css";
import { CookieConsentProvider } from "@/components/cookie-consent-provider";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { VisitorPresenceProvider } from "@/components/visitor-presence-provider";
import {
  COOKIE_CONSENT_COOKIE_NAME,
  isCookieConsentChoice,
} from "@/lib/cookie-consent";

const besley = Besley({ variable: "--font-besley", subsets: ["latin"] });
const franklin = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Runs before first paint: plays the count-in once per session, never under reduced motion.
const introScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("intro")){sessionStorage.setItem("intro","1");document.documentElement.dataset.intro="1"}}catch(e){}`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  const cookieStore = await cookies();
  const consentCookie = cookieStore.get(COOKIE_CONSENT_COOKIE_NAME)?.value;
  const initialConsent = isCookieConsentChoice(consentCookie)
    ? consentCookie
    : null;

  return (
    // The font variables sit on <html> so the theme's font-family resolves there.
    <html lang={locale} className={`${besley.variable} ${franklin.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <div className="count-in" aria-hidden="true">
          {[1, 2, 3, 4].map(n => (
            <span key={n} style={{ "--n": n - 1, "--beat": n === 4 ? "var(--rec)" : undefined } as React.CSSProperties}>{n}</span>
          ))}
        </div>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <CookieConsentProvider initialChoice={initialConsent}>
              <VisitorPresenceProvider>
                <SmoothScroll>
                  <Navigation />
                  <div>{children}</div>
                  <Footer />
                </SmoothScroll>
              </VisitorPresenceProvider>
            </CookieConsentProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
