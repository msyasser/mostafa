import { Download } from "lucide-react";

// Where to get the MY Hub app: one row per platform, each with the store's official badge. Windows is on the
// Microsoft Store; Mac and iPhone share one App Store listing.
// The badges are the stores' own SVGs (get.microsoft.com/images and toolbox.marketingtools.apple.com), kept in
// /public/badges and never redrawn. Apple asks for its black badge when another store's badge is next to it, and
// for at least 40px of height, so both are the dark versions at 40px.
// `place` says which page was clicked; on the Microsoft link it is also the campaign id (cid) in Partner Center.
const MICROSOFT_ID = "9NGS8111LT4V";
const APP_STORE_URL = "https://apps.apple.com/app/id6839750899";
// Android, until the Google Play release is public. The file must be the "Signed, universal APK" from Play Console
// (App bundle explorer > Downloads), never a local build: only Google's signature lets people update from Google Play
// later, and a build signed with another key counts as a new device on the account.
// When Google Play is public: replace this row with the Google Play badge and delete the file.
const ANDROID_APK = "/downloads/MY-Hub-Android-1.0.3.apk";

// The Microsoft row shows only when its listing address is set.
function microsoftLive() {
  return /^https:\/\//.test(process.env.NEXT_PUBLIC_MYHUB_STORE_URL || "");
}

export default function StoreBadges({ locale, place, className = "" }) {
  const ar = locale === "ar";
  const lang = ar ? "ar" : "en";
  const stores = [
    microsoftLive() && {
      id: "microsoft",
      href: `https://apps.microsoft.com/detail/${MICROSOFT_ID}?referrer=appbadge&cid=website-${place}&mode=full`,
      platform: ar ? "ويندوز" : "Windows",
      badge: `/badges/ms-store-${lang}-dark.svg`,
      alt: ar ? "نزّله من Microsoft Store" : "Download from the Microsoft Store",
      width: 146,
      // Apple's badge has a grey outline of its own; the same line around this one makes them a pair.
      outline: "rounded-[5px] ring-1 ring-[#A6A6A6]",
    },
    {
      id: "apple",
      href: APP_STORE_URL,
      platform: ar ? "ماك وآيفون" : "Mac and iPhone",
      badge: `/badges/app-store-${lang}.svg`,
      alt: ar ? "نزّله من App Store" : "Download on the App Store",
      width: 120,
    },
    { id: "android-apk", href: ANDROID_APK, platform: ar ? "أندرويد" : "Android", file: true },
  ].filter(Boolean);

  return (
    <div className={`w-full max-w-[360px] ${className}`}>
    <ul className="divide-y divide-[#3D342B] overflow-hidden rounded-2xl border border-[#3D342B] bg-[#171411]">
      {stores.map((store) => (
        <li key={store.id}>
          <a
            href={store.href}
            {...(store.file ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
            data-track="course_store_click"
            data-track-place={place}
            data-track-store={store.id}
            className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 transition-colors duration-150 hover:bg-[#211C17] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F4D9B6]"
          >
            <span className="whitespace-nowrap text-start text-sm font-medium leading-snug text-[#FAF7F2]">{store.platform}</span>
            {store.file ? (
              <span className="inline-flex h-10 w-[146px] shrink-0 items-center justify-center gap-2 rounded-[5px] bg-black text-sm font-medium text-white ring-1 ring-[#A6A6A6]">
                <Download size={18} aria-hidden="true" />
                {ar ? <span>تنزيل <bdi>APK</bdi></span> : "Download APK"}
              </span>
            ) : (
            // eslint-disable-next-line @next/next/no-img-element -- fixed-size vector badge, nothing to optimise
            <img src={store.badge} alt={store.alt} width={store.width} height={40} className={`h-10 w-auto max-w-none shrink-0 ${store.outline || ""}`} />
            )}
          </a>
        </li>
      ))}
    </ul>
    <p className="mt-3 text-start text-[13px] leading-relaxed text-[#BDB3A7]">
      {ar
        ? "على أندرويد (8 أو أحدث): افتح الملف بعد التحميل، ولو الموبايل سألك، اسمح بالتثبيت من المتصفح."
        : "On Android (8 or later): open the file after it downloads. If your phone asks, allow installs from your browser."}
    </p>
    </div>
  );
}
