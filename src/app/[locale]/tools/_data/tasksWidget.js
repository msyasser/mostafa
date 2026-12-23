// Links for the Notion Tasks Widget app, one row per platform. An empty url shows the row as "coming soon".
// Mac and iPhone share one App Store record; "?platform=mac" opens the Mac listing.
export const tasksWidget = {
    stores: [
        { id: "windows", store: "microsoft", url: "https://apps.microsoft.com/detail/9MW20B1ZX6ML", place: "microsoft_store" },
        { id: "mac", store: "apple", url: "https://apps.apple.com/us/app/tasks-widget-for-notion/id6839749862?platform=mac", place: "app_store_mac" },
        { id: "iphone", store: "apple", url: "https://apps.apple.com/us/app/tasks-widget-for-notion/id6839749862", place: "app_store_iphone" },
        // Android, until the Google Play release is public. The file must be the "Signed, universal APK" from Play Console
        // (App bundle explorer > Downloads), never a local build: only Google's signature lets people update from Google
        // Play later. When Google Play is public: put its address and badge here and delete the file.
        { id: "android", store: "apk", url: "/downloads/Tasks-Widget-Android-3.3.3.apk", place: "android_apk", file: true },
    ],
    notionGalleryUrl: "https://www.notion.com/connections/tasks-widget",
    privacyUrl: "https://auth.mostafayasser.com/tasks-widget/privacy",
    // Screenshots, one set per language: /public/tasks-widget/<locale>/<name>.webp. The first Windows one is the page's main image.
    screenshots: {
        windows: { names: ["overview", "actions", "connect-notion", "style", "languages"], width: 1600, height: 900 },
        mac: { names: ["mac-today", "mac-quick-add", "mac-settings", "mac-light"], width: 1000, height: 750 },
        // The App Store shows the same English iPhone set on its Arabic page, so both folders hold these.
        iphone: { names: ["iphone-widgets", "iphone-large-widget", "iphone-today", "iphone-style"], width: 540, height: 1171 },
    },
};
