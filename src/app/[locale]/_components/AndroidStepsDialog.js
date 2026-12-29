"use client";

import { ExternalLink, X } from "lucide-react";
import { useId, useRef } from "react";

// The Android row of the store list: one button that opens a popup with the Google Play testing steps in detail.
// The order matters: the store page opens only for an account that joined the group and accepted the test.
// When Google Play is public: delete this file, put the Google Play badge in StoreBadge.js, and delete
// /public/downloads/MY-Hub-Android-1.0.3.apk, which stays only so that old links keep working.
const PLAY_PACKAGE = "com.mostafayasser.courses";
const LINKS = {
  "play-group": "https://groups.google.com/g/task-widget-testers",
  "play-optin": `https://play.google.com/apps/testing/${PLAY_PACKAGE}`,
  "play-install": `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`,
};

const COPY = {
  ar: {
    platform: "أندرويد",
    open: "خطوات التنزيل من",
    title: <>تنزيل <bdi>MY Hub</bdi> على أندرويد</>,
    intro: <>التطبيق في مرحلة الاختبار على <bdi>Google Play</bdi>. امشي على الخطوات بالترتيب، وبنفس إيميل جوجل اللي على موبايلك. محتاج أندرويد 8 أو أحدث.</>,
    steps: [
      {
        id: "play-group",
        title: "ادخل جروب الاختبار",
        text: <>افتح الجروب بنفس إيميل جوجل اللي على موبايلك، ودوس <bdi>Join group</bdi>.</>,
        button: "افتح الجروب",
      },
      {
        id: "play-optin",
        title: "فعّل الاختبار",
        text: <>افتح لينك الاختبار بنفس الإيميل، ودوس <bdi>Become a tester</bdi>.</>,
        button: "افتح لينك الاختبار",
      },
      {
        id: "play-install",
        title: <>نزّل <bdi>MY Hub</bdi></>,
        text: <>افتح صفحة التطبيق على <bdi>Google Play</bdi> ودوس <bdi>Install</bdi>.</>,
        button: <>افتح <bdi>Google Play</bdi></>,
      },
    ],
    helpTitle: "الصفحة مش بتفتح؟",
    help: "اتأكد إنك خلصت أول خطوتين، وإنك فاتح بنفس إيميل جوجل. لو لسه، استنى شوية وجرّب تاني.",
    after: "بعد التنزيل، سجّل دخول بنفس الإيميل اللي اشتريت بيه الكورس.",
    close: "إغلاق",
  },
  en: {
    platform: "Android",
    open: "How to install from",
    title: "Install MY Hub on Android",
    intro: "The app is in testing on Google Play. Follow the steps in order, with the same Google account you use on your phone. You need Android 8 or later.",
    steps: [
      {
        id: "play-group",
        title: "Join the testers group",
        text: "Open the group with the Google account on your phone and tap Join group.",
        button: "Open the group",
      },
      {
        id: "play-optin",
        title: "Turn on testing",
        text: "Open the test link with the same account and tap Become a tester.",
        button: "Open the test link",
      },
      {
        id: "play-install",
        title: "Install MY Hub",
        text: "Open the app's page on Google Play and tap Install.",
        button: "Open Google Play",
      },
    ],
    helpTitle: "Page not opening?",
    help: "Check that you finished the first two steps and are using the same Google account. If it still does not open, wait a little and try again.",
    after: "After installing, sign in with the email you bought the course with.",
    close: "Close",
  },
};

export default function AndroidStepsDialog({ locale, place }) {
  const copy = COPY[locale === "ar" ? "ar" : "en"];
  const dialogRef = useRef(null);
  const titleId = useId();

  // showModal() gives the focus trap, Escape and focus return; only the page scroll needs a hand.
  const open = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        data-track="course_store_click"
        data-track-place={place}
        data-track-store="android-steps"
        className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 transition-colors duration-150 hover:bg-[#211C17] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F4D9B6]"
      >
        <span className="whitespace-nowrap text-start text-sm font-medium leading-snug text-[#FAF7F2]">{copy.platform}</span>
        {/* Same size and outline as the store badges above it. Not Google's own "Get it on" badge: that one is only for
            apps that are public on Google Play. */}
        <span className="inline-flex h-10 w-[146px] shrink-0 items-center justify-center gap-2 rounded-[5px] bg-black text-white ring-1 ring-[#A6A6A6]">
          {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size vector mark, nothing to optimise */}
          <img src="/badges/google-play-mark.svg" alt="" width={21} height={24} className="h-6 w-auto max-w-none shrink-0" />
          <span className="flex flex-col items-start whitespace-nowrap">
            <span className="text-[10px] leading-[13px]">{copy.open}</span>
            <bdi className="text-base font-medium leading-[18px]">Google Play</bdi>
          </span>
        </span>
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => { document.documentElement.style.overflow = ""; }}
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[480px] overflow-y-auto overscroll-contain rounded-2xl border border-[#3D342B] bg-[#171411] p-0 text-start text-[#FAF7F2] shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <h2 id={titleId} className="flex-1 pt-1.5 text-xl font-bold leading-snug">{copy.title}</h2>
            <button
              type="button"
              onClick={close}
              aria-label={copy.close}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#3D342B] text-[#FAF7F2] transition-colors hover:border-[#D7B180] hover:text-[#D7B180] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F4D9B6]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#BDB3A7]">{copy.intro}</p>
          <ol className="mt-5 space-y-5">
            {copy.steps.map((step, index) => (
              <li key={step.id} className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#D7B180] text-sm font-semibold text-[#D7B180]">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="pt-1 text-base font-semibold leading-snug">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#BDB3A7]">{step.text}</p>
                  <a
                    href={LINKS[step.id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="course_store_click"
                    data-track-place={place}
                    data-track-store={step.id}
                    className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#D7B180] px-4 text-sm font-semibold text-[#17100B] transition-colors hover:bg-[#F4D9B6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D9B6]"
                  >
                    {/* One span, so the gap is only between the words and the icon */}
                    <span>{step.button}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-xl border border-[#3D342B] bg-[#211C17] p-4 text-sm leading-relaxed">
            <p className="font-semibold">{copy.helpTitle}</p>
            <p className="mt-1 text-[#BDB3A7]">{copy.help}</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#BDB3A7]">{copy.after}</p>
        </div>
      </dialog>
    </>
  );
}
