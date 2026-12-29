// Links for the Notion Tasks Widget app, one row per platform. An empty url shows the row as "coming soon".
// Mac and iPhone share one App Store record; "?platform=mac" opens the Mac listing.
export const tasksWidget = {
    stores: [
        { id: "windows", store: "microsoft", url: "https://apps.microsoft.com/detail/9MW20B1ZX6ML", place: "microsoft_store" },
        { id: "mac", store: "apple", url: "https://apps.apple.com/us/app/tasks-widget-for-notion/id6839749862?platform=mac", place: "app_store_mac" },
        { id: "iphone", store: "apple", url: "https://apps.apple.com/us/app/tasks-widget-for-notion/id6839749862", place: "app_store_iphone" },
        // Android is in closed testing on Google Play, so its row opens a popup with three steps, in order: the store page opens only for
        // an account that joined the group and accepted the test. When Google Play is public: replace the steps with the
        // store address, and delete /public/downloads/Tasks-Widget-Android-3.3.3.apk, which stays only so that
        // old links keep working.
        {
            id: "android",
            steps: [
                { id: "group", url: "https://groups.google.com/g/task-widget-testers", place: "play_group" },
                { id: "optin", url: "https://play.google.com/apps/testing/com.mostafayasser.taskswidget", place: "play_optin" },
                { id: "install", url: "https://play.google.com/store/apps/details?id=com.mostafayasser.taskswidget", place: "play_install" },
            ],
        },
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
