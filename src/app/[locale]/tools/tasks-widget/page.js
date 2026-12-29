import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";
import { tasksWidget } from "../_data/tasksWidget";

const card = "rounded-[18px] border border-main/20 bg-white/[0.045]";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "ToolsPage.tasksWidget" });
    const siteUrl = "https://www.mostafayasser.com";
    const url = `${siteUrl}/${locale}/tools/tasks-widget`;
    const image = `${siteUrl}/tasks-widget/${locale === "ar" ? "ar" : "en"}/overview.webp`;
    const title = t("metaTitle");
    const description = t("metaDescription");

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            title,
            description,
            url,
            siteName: "Mostafa Yasser",
            images: [{ url: image, width: 1600, height: 900, alt: t("title") }],
            type: "website",
        },
        twitter: { card: "summary_large_image", title, description, images: [image] },
    };
}

// One row per platform with the store's official badge; Android lists its Google Play steps, and a platform without a
// listing says "coming soon".
function Downloads({ t, lang }) {
    const badges = {
        microsoft: { src: `/badges/ms-store-${lang}-dark.svg`, width: 146, outline: "rounded-[5px] ring-1 ring-[#A6A6A6]" },
        apple: { src: `/badges/app-store-${lang}.svg`, width: 120, outline: "" },
    };
    return (
        <div className="w-full max-w-[380px]">
            <h2 className="mb-3 text-sm font-semibold text-neutral-300">{t("downloadTitle")}</h2>
            <ul className="divide-y divide-[#3D342B] overflow-hidden rounded-2xl border border-[#3D342B] bg-[#171411]">
                {tasksWidget.stores.map((store) => {
                    const row = "flex min-h-[64px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3";
                    const name = <span className="text-sm font-medium text-[#FAF7F2]">{t(`platforms.${store.id}`)}</span>;
                    if (store.steps) {
                        return (
                            <li key={store.id} className="px-4 pb-2 pt-3">
                                {name}
                                <ol className="mt-1">
                                    {store.steps.map((step, index) => (
                                        <li key={step.id}>
                                            <a
                                                href={step.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                data-track="tasks_widget_store_click"
                                                data-track-place={step.place}
                                                className="-mx-4 flex items-center gap-3 px-4 py-2 transition-colors duration-150 hover:bg-[#211C17] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F4D9B6]"
                                            >
                                                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-main text-xs font-semibold text-main">{index + 1}</span>
                                                <span className="min-w-0 flex-1 text-[13px] leading-snug text-neutral-300">{t.rich(`androidSteps.${step.id}.text`, { bdi: (chunks) => <bdi>{chunks}</bdi> })}</span>
                                                <span className="inline-flex h-10 w-[76px] shrink-0 items-center justify-center rounded-[5px] bg-black text-sm font-medium text-white ring-1 ring-[#A6A6A6]">{t(`androidSteps.${step.id}.button`)}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </li>
                        );
                    }
                    if (!store.url) {
                        return (
                            <li key={store.id} className={row}>
                                {name}
                                <span className="text-sm text-neutral-400">{t("comingSoon")}</span>
                            </li>
                        );
                    }
                    const badge = badges[store.store];
                    return (
                        <li key={store.id}>
                            <a
                                href={store.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-track="tasks_widget_store_click"
                                data-track-place={store.place}
                                className={`${row} transition-colors duration-150 hover:bg-[#211C17] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F4D9B6]`}
                            >
                                {name}
                                {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size vector badge, nothing to optimise */}
                                <img src={badge.src} alt={t(`storeAlt.${store.store}`)} width={badge.width} height={40} className={`h-10 w-auto max-w-none shrink-0 ${badge.outline}`} />
                            </a>
                        </li>
                    );
                })}
            </ul>
            <p className="mt-3 text-[13px] leading-relaxed text-neutral-400">{t("androidNote")}</p>
            <a
                href={tasksWidget.notionGalleryUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="tasks_widget_store_click"
                data-track-place="notion_gallery"
                className="mt-3 inline-block text-sm text-main underline underline-offset-4"
            >
                {t("notionGallery")}
            </a>
        </div>
    );
}

export default async function TasksWidgetPage({ params }) {
    const { locale } = await params;
    const lang = locale === "ar" ? "ar" : "en";
    const t = await getTranslations("ToolsPage.tasksWidget");
    const platforms = t.raw("platformDetails");
    const features = t.raw("features");
    const steps = t.raw("steps");
    const privacy = t.raw("privacy");
    const { windows, mac, iphone } = tasksWidget.screenshots;
    const [hero, ...windowsGallery] = windows.names;
    const galleries = [
        { id: "windows", names: windowsGallery, width: windows.width, height: windows.height },
        { id: "mac", names: mac.names, width: mac.width, height: mac.height },
        { id: "iphone", names: iphone.names, width: iphone.width, height: iphone.height, portrait: true },
    ];

    return (
        <div className="min-h-screen bg-neutral-950 px-6 pb-24 pt-10 text-white selection:bg-main selection:text-neutral-900">
            <div className="mx-auto max-w-[1100px]">
                <Link href="/tools" className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white">
                    <span className="inline-block rtl:-scale-x-100" aria-hidden="true">←</span>
                    {t("backToTools")}
                </Link>

                <header className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
                    <div className="max-w-2xl">
                        <span className="inline-block rounded-md bg-main px-2.5 py-0.5 text-xs font-semibold text-neutral-900">{t("badge")}</span>
                        <h1 className="mt-4 text-4xl font-semibold leading-[1.15] md:text-5xl">{t("title")}</h1>
                        <p className="mt-5 text-lg leading-relaxed text-neutral-400">{t("subtitle")}</p>
                        <p className="mt-4 text-sm text-neutral-400">{t("requirements")}</p>
                    </div>
                    <Downloads t={t} lang={lang} />
                </header>

                <div className="mt-10 overflow-hidden rounded-[22px] border border-main/20 shadow-2xl">
                    <Image
                        src={`/tasks-widget/${lang}/${hero}.webp`}
                        alt={t(`shotAlts.${hero}`)}
                        width={windows.width}
                        height={windows.height}
                        priority
                        sizes="(min-width: 1100px) 1100px, 100vw"
                        className="h-auto w-full"
                    />
                </div>

                <section className="mt-16">
                    <h2 className="mb-6 text-3xl font-semibold">{t("platformsTitle")}</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        {platforms.map((platform) => (
                            <div key={platform.id} className={`${card} p-6`}>
                                <h3 className="text-xl font-semibold text-white">{platform.t}</h3>
                                <p className="mt-1 text-[13px] text-main">{platform.req}</p>
                                <ul className="mt-4 space-y-2.5">
                                    {platform.items.map((item) => (
                                        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-neutral-300">
                                            <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-main" aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-16">
                    <h2 className="mb-6 text-3xl font-semibold">{t("featuresTitle")}</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        {features.map((feature) => (
                            <div key={feature.t} className={`${card} p-6`}>
                                <h3 className="text-xl font-semibold text-white">{feature.t}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-neutral-400">{feature.d}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-16">
                    <h2 className="mb-6 text-3xl font-semibold">{t("howTitle")}</h2>
                    <ol className="grid gap-4 md:grid-cols-2">
                        {steps.map((step, index) => (
                            <li key={step} className={`${card} flex items-start gap-4 p-5`}>
                                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-main bg-neutral-950 text-sm font-semibold text-main">
                                    {index + 1}
                                </span>
                                <span className="text-[15px] leading-relaxed text-neutral-300">{step}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-5 text-neutral-400">
                        {t("templateText")}{" "}
                        <Link href="/templates/taskhub" className="text-main underline underline-offset-4">
                            {t("templateCta")}
                        </Link>
                    </p>
                </section>

                <section className="mt-16">
                    <h2 className="mb-6 text-3xl font-semibold">{t("screenshotsTitle")}</h2>
                    {galleries.map((gallery) => (
                        <div key={gallery.id} className="mb-10 last:mb-0">
                            <h3 className="mb-4 text-xl font-semibold text-neutral-200">{t(`shotsGroups.${gallery.id}`)}</h3>
                            <div className={`grid gap-4 ${gallery.portrait ? "grid-cols-2 md:grid-cols-4" : "md:grid-cols-2"}`}>
                                {gallery.names.map((name) => (
                                    <div key={name} className="overflow-hidden rounded-[18px] border border-main/20">
                                        <Image
                                            src={`/tasks-widget/${lang}/${name}.webp`}
                                            alt={t(`shotAlts.${name}`)}
                                            width={gallery.width}
                                            height={gallery.height}
                                            sizes={gallery.portrait ? "(min-width: 768px) 260px, 50vw" : "(min-width: 768px) 540px, 100vw"}
                                            className="h-auto w-full"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </section>

                <section className={`${card} mt-16 p-6 md:p-8`}>
                    <h2 className="text-2xl font-semibold">{t("privacyTitle")}</h2>
                    <ul className="mt-4 space-y-2.5">
                        {privacy.map((line) => (
                            <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-neutral-300">
                                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-main" aria-hidden="true" />
                                <span>{line}</span>
                            </li>
                        ))}
                    </ul>
                    <a href={tasksWidget.privacyUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-main underline underline-offset-4">
                        {t("privacyLink")}
                    </a>
                    <p className="mt-5 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-neutral-400">{t("independent")}</p>
                </section>
            </div>
        </div>
    );
}
