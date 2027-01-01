// Which texts are sent to the browser with every page.
//
// Server components read every message directly, so a page only has to carry the texts its
// "use client" components read. Sending everything made each page 400-600 KB.
// If a browser component shows a key like "BlogSlug.x" instead of its text, its namespace is
// missing from the list here (or from the nested provider of its page).

const SITE_NAMESPACES = [
  "AboutPage",
  "AssetTracker",
  "Auth",
  "Categories",
  "ContactPage",
  "EventCountdown",
  "FloatingNav",
  "Footer",
  "HabitTracker",
  "HomePage",
  "Navigation",
  "NotFound",
  "ProfilePage",
  "QuranPlanner",
  "RamadanPrayers",
  "StudyPlanner",
  "Subscription",
  "TemplatesPage",
  "ToolsPage",
  "WeatherWidget",
];

const pick = (source, keys) =>
  Object.fromEntries(keys.filter((key) => key in source).map((key) => [key, source[key]]));

// The menu and the template cards only read a template's name, image and price.
// `fullName` keeps the whole entry of one template, for that template's own page.
function templateTexts(templateSlug, fullName) {
  return Object.fromEntries(
    Object.entries(templateSlug).map(([key, value]) => {
      const isTemplate = typeof value === "object" && "price" in value;
      return [key, isTemplate && key !== fullName ? pick(value, ["name", "image", "price"]) : value];
    })
  );
}

// For the main layout.
export function siteMessages(messages) {
  const course = messages.NotionCoursePage;
  return {
    ...pick(messages, SITE_NAMESPACES),
    TemplateSlug: templateTexts(messages.TemplateSlug),
    NotionCoursePage: {
      card: course.card,
      hero: pick(course.hero, ["note"]),
      app: course.app,
      enroll: pick(course.enroll, ["form", "soon", "priceValue", "priceUnit", "oldPrice", "newPrice", "localApprox", "localAbout", "charged"]),
    },
  };
}

// For one template's page. A nested provider replaces the layout's messages, so this lists
// everything the browser components inside that page read.
export function templatePageMessages(messages, templateName) {
  return {
    ...pick(messages, ["Categories", "FloatingNav", "TemplatesPage"]),
    TemplateSlug: templateTexts(messages.TemplateSlug, templateName),
  };
}

// For one blog post's page.
export function blogPostMessages(messages, blogTitle) {
  return { BlogSlug: pick(messages.BlogSlug, [blogTitle]) };
}
