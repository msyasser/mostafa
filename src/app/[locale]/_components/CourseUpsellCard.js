import Image from "next/image";
import Link from "next/link";

// Course card shown at the end of every Arabic template page (free and premium).
// Arabic only: English template pages return nothing.
const FIRST_LESSON_URL = "https://www.youtube.com/watch?v=y3sMAnlCXE0";

export default function CourseUpsellCard({ locale, place }) {
    if (locale !== "ar") return null;

    return (
        <section dir="rtl" className="px-6 md:px-12 lg:px-24 mt-20 mb-10 text-right">
            <div
                className="relative overflow-hidden max-w-6xl mx-auto rounded-3xl border border-[#D7B180]/35 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-10 items-center"
                style={{
                    background:
                        "radial-gradient(700px 360px at 85% 0%, rgba(215,177,128,.20), transparent 70%), linear-gradient(160deg, #17120e, #0c0b0a 60%)",
                }}
            >
                <div>
                    <span className="inline-block text-sm font-bold text-[#D7B180] border border-[#D7B180]/45 rounded-full px-4 py-1 mb-4">
                        كورس نوشن الكامل بالعربي
                    </span>
                    <h2 className="text-2xl md:text-4xl font-bold leading-snug text-white">
                        القالب بيوفّر وقتك.
                        <br />
                        <span className="text-[#D7B180]">والكورس بيخلّيك تبني اللي إنت محتاجه.</span>
                    </h2>
                    <p className="text-base md:text-lg leading-loose text-[#cfc6bb] mt-4">
                        لو عايز تفهم نوشن بجد وتبني أنظمتك بنفسك بدل ما تدوّر على قالب لكل حاجة، ابدأ بالكورس.
                    </p>
                    <ul className="mt-4 grid gap-2 text-[#e9dfd1] text-base md:text-lg">
                        {[
                            "من أول إنشاء الحساب لحد قواعد البيانات والأتمتة",
                            "مشروع واحد بتبنيه بإيدك: نظامك الخاص",
                            "أول الدروس ببلاش على يوتيوب",
                        ].map((item) => (
                            <li key={item} className="flex gap-2">
                                <span className="text-[#D7B180] font-bold">✓</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-wrap gap-3 mt-6">
                        <Link
                            href="/ar/courses/notion-course"
                            data-track="course_upsell_click"
                            data-track-place={place}
                            className="bg-[#D7B180] text-[#1b1410] font-bold rounded-full px-6 py-3 transition hover:brightness-110"
                        >
                            شوف الكورس
                        </Link>
                        <a
                            href={FIRST_LESSON_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-track="course_upsell_youtube_click"
                            data-track-place={place}
                            className="border border-[#D7B180]/60 text-[#D7B180] rounded-full px-5 py-3 transition hover:bg-[#D7B180]/10"
                        >
                            ▶ اتفرج على أول درس ببلاش
                        </a>
                    </div>
                </div>
                <Link href="/ar/courses/notion-course" aria-label="كورس نوشن الكامل بالعربي" tabIndex={-1}>
                    <Image
                        src="/courses/notion-course-ar.webp"
                        alt="كورس نوشن من الصفر لنظامك"
                        width={1600}
                        height={900}
                        className="w-full rounded-2xl border border-[#D7B180]/30"
                        unoptimized
                    />
                </Link>
            </div>
        </section>
    );
}
