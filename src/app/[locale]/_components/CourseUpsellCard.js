import Image from "next/image";
import Link from "next/link";

// Course card shown at the end of every template page (free and premium), in Arabic and English.
// lead="general" swaps the two headline lines for pages that are not about a template (tools, blog).
const FIRST_LESSON_URL = "https://www.youtube.com/watch?v=y3sMAnlCXE0";

const copy = {
    ar: {
        dir: "rtl",
        eyebrow: "كورس نوشن الكامل بالعربي",
        line1: "القالب بيوفّر وقتك.",
        line2: "والكورس بيخلّيك تبني اللي إنت محتاجه.",
        general1: "خلّي نوشن يشتغل بطريقتك.",
        general2: "واتعلّم تبني نظامك من الصفر.",
        body: "لو عايز تفهم نوشن بجد وتبني أنظمتك بنفسك بدل ما تدوّر على قالب لكل حاجة، ابدأ بالكورس.",
        points: [
            "من أول إنشاء الحساب لحد قواعد البيانات والأتمتة",
            "مشروع واحد بتبنيه بإيدك: نظامك الخاص",
            "أول الدروس ببلاش على يوتيوب",
        ],
        cta: "شوف الكورس",
        free: "▶ اتفرج على أول درس ببلاش",
        alt: "كورس نوشن من الصفر لنظامك",
    },
    en: {
        dir: "ltr",
        eyebrow: "The complete Notion course · taught in Arabic",
        line1: "The template saves you time.",
        line2: "The course teaches you to build what you need.",
        general1: "Make Notion work your way.",
        general2: "Learn to build your own system from zero.",
        body: "Want to really understand Notion and build your own systems instead of looking for a template for everything? Start with the course.",
        points: [
            "From creating your account to databases and automations",
            "One project you build yourself: your own system",
            "The first lessons are free on YouTube",
        ],
        cta: "See the course",
        free: "▶ Watch the first lesson free",
        alt: "Notion course: zero to your system",
    },
};

export default function CourseUpsellCard({ locale, place, lead = "template" }) {
    const lang = locale === "ar" ? "ar" : "en";
    const c = copy[lang];
    const courseHref = `/${lang}/courses/notion-course`;

    return (
        <section dir={c.dir} className={`px-6 md:px-12 lg:px-24 mt-20 mb-10 ${lang === "ar" ? "text-right" : "text-left"}`}>
            <div
                className="relative overflow-hidden max-w-6xl mx-auto rounded-3xl border border-[#D7B180]/35 p-6 md:p-10 grid grid-cols-1 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-center"
                style={{
                    background:
                        "radial-gradient(700px 360px at 85% 0%, rgba(215,177,128,.20), transparent 70%), linear-gradient(160deg, #17120e, #0c0b0a 60%)",
                }}
            >
                <div>
                    <span className="inline-block text-sm font-bold text-[#D7B180] border border-[#D7B180]/45 rounded-full px-4 py-1 mb-4">
                        {c.eyebrow}
                    </span>
                    <h2 className="text-2xl md:text-4xl font-bold leading-snug text-white">
                        {lead === "general" ? c.general1 : c.line1}
                        <br />
                        <span className="text-[#D7B180]">{lead === "general" ? c.general2 : c.line2}</span>
                    </h2>
                    <p className="text-base md:text-lg leading-loose text-[#cfc6bb] mt-4">{c.body}</p>
                    <ul className="mt-4 grid gap-2 text-[#e9dfd1] text-base md:text-lg">
                        {c.points.map((item) => (
                            <li key={item} className="flex gap-2">
                                <span className="text-[#D7B180] font-bold">✓</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-wrap gap-3 mt-6">
                        <Link
                            href={courseHref}
                            data-track="course_upsell_click"
                            data-track-place={place}
                            className="bg-[#D7B180] text-[#1b1410] font-bold rounded-full px-6 py-3 transition hover:brightness-110"
                        >
                            {c.cta}
                        </Link>
                        <a
                            href={FIRST_LESSON_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-track="course_upsell_youtube_click"
                            data-track-place={place}
                            className="border border-[#D7B180]/60 text-[#D7B180] rounded-full px-5 py-3 transition hover:bg-[#D7B180]/10"
                        >
                            {c.free}
                        </a>
                    </div>
                </div>
                <Link href={courseHref} aria-label={c.eyebrow} tabIndex={-1} className="order-first md:order-none max-w-[380px] w-full mx-auto">
                    <Image
                        src={`/courses/notion-course-square-${lang}.webp`}
                        alt={c.alt}
                        width={1080}
                        height={1080}
                        className="w-full aspect-square rounded-2xl border border-[#D7B180]/30"
                        unoptimized
                    />
                </Link>
            </div>
        </section>
    );
}
