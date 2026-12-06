import { Oswald, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/src/i18n/routing";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import "@/src/app/[locale]/_styles/globals.css";

const oswald = Oswald({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
    preload: true,
    fallback: ["system-ui", "arial"],
});

const tajawal = Tajawal({
    subsets: ["arabic", "latin"],
    weight: ["400", "700"],
    display: "swap",
    preload: true,
    fallback: ["system-ui", "arial"],
});

// Only what the widgets read; the full site messages made each widget ~380 KB.
const WIDGET_MESSAGES = [
  "AssetTracker",
  "EventCountdown",
  "HabitTracker",
  "HomePage",
  "QuranPlanner",
  "RamadanPrayers",
  "StudyPlanner",
  "ToolsPage",
  "WeatherWidget",
];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = {
    robots: {
        index: false,
        follow: false,
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default async function EmbedLayout({ children, params }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const allMessages = await getMessages({ locale });
    const messages = Object.fromEntries(
        WIDGET_MESSAGES.map((name) => [name, allMessages[name]])
    );
    const dir = locale === "ar" ? "rtl" : "ltr";

    // Validate that the incoming `locale` parameter is valid
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    return (
        <html
            lang={locale}
            dir={dir}
            className={locale === "ar" ? tajawal.className : oswald.className}
            suppressHydrationWarning={true}
        >
            <body className="bg-transparent min-h-screen flex flex-col overflow-y-auto">
                <NextIntlClientProvider locale={locale} messages={messages}>
                    <main className="flex-1 flex flex-col w-full">
                        <Suspense fallback={null}>{children}</Suspense>
                    </main>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
