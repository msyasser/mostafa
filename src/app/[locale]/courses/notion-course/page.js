import { getTranslations, setRequestLocale } from "next-intl/server";
import CoursePage from "./_components/CoursePage";
import { course } from "./_data/course";
import { sections } from "./_data/curriculum";
import { getCourseRates } from "@/src/lib/courseRates";

// Rebuild once a day, for the exchange rates behind the local price.
export const revalidate = 86400;

const SITE_URL = "https://www.mostafayasser.com";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "NotionCoursePage.meta" });
    const title = t("title");
    const description = t("description");
    const url = `${SITE_URL}/${locale}/courses/notion-course`;
    const image = `${SITE_URL}/courses/notion-course-${locale === "ar" ? "ar" : "en"}.webp`;

    return {
        title,
        description,
        alternates: {
            canonical: url,
            languages: {
                en: `${SITE_URL}/en/courses/notion-course`,
                ar: `${SITE_URL}/ar/courses/notion-course`,
                "x-default": `${SITE_URL}/ar/courses/notion-course`,
            },
        },
        openGraph: {
            title,
            description,
            url,
            siteName: "Mostafa Yasser",
            type: "website",
            images: [{ url: image, width: 1600, height: 900, alt: title }],
        },
        twitter: { card: "summary_large_image", title, description, images: [image] },
    };
}

export default async function NotionCoursePage({ params }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: "NotionCoursePage.meta" });
    const tFaq = await getTranslations({ locale, namespace: "NotionCoursePage.faq" });

    const rates = await getCourseRates();

    const lessons = sections.flatMap((section) => section.lessons);
    const seconds = lessons.reduce((sum, lesson) => sum + lesson.seconds, 0);
    const url = `${SITE_URL}/${locale}/courses/notion-course`;
    const instructor = {
        "@type": "Person",
        name: locale === "ar" ? "مصطفى ياسر" : "Mostafa Yasser",
        alternateName: locale === "ar" ? "Mostafa Yasser" : "مصطفى ياسر",
        jobTitle: "Notion Consulting Partner",
        url: SITE_URL,
        sameAs: [
            "https://youtube.com/@engmsyasser",
            "https://linkedin.com/in/engmsyasser",
            "https://notion.com/@mostafayasser",
            "https://x.com/engmsyasser",
            "https://facebook.com/engmsyasser",
            "https://instagram.com/engmsyasser",
        ],
    };
    const courseLd = {
        "@context": "https://schema.org",
        "@type": "Course",
        name: t("title"),
        description: t("description"),
        inLanguage: "ar",
        url,
        image: `${SITE_URL}/courses/notion-course-${locale === "ar" ? "ar" : "en"}.webp`,
        provider: instructor,
        educationalCredentialAwarded: "Notion Power User (NPU)",
        coursePrerequisites: locale === "ar" ? "مفيش خبرة سابقة مطلوبة" : "No previous experience needed",
        offers: {
            "@type": "Offer",
            category: "Paid",
            price: course.priceEgp,
            priceCurrency: "EGP",
            url,
            // In stock while sales are open (NEXT_PUBLIC_COURSE_SALES=open); a pre-order while the page only collects emails.
            availability: course.salesOpen ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
        },
        hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            courseWorkload: `PT${Math.round(seconds / 3600)}H`,
            instructor,
        },
    };
    const faqLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: tFaq.raw("items").map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
    };
    const ld = (data) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

    // The page is static, so it arrives with the EGP price. For a visitor outside Egypt this hides that price before the
    // first paint, until the browser shows the one in their currency (4 seconds at most, in case scripts are blocked).
    const priceCss = "@keyframes price-wait{from{visibility:hidden}to{visibility:visible}}[data-abroad] .price-wait{animation:price-wait 4s step-end}";
    const priceJs = "(function(){var m=document.cookie.match(/(?:^|; )geo_country=([A-Z]{2})/);if(m&&m[1]!=='EG'&&m[1]!=='XX')document.documentElement.setAttribute('data-abroad','')})()";

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: priceCss }} />
            <script dangerouslySetInnerHTML={{ __html: priceJs }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={ld(courseLd)} />
            <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqLd)} />
            <CoursePage rates={rates} />
        </>
    );
}
