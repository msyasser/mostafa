import ConfirmationCard from "../../_components/ConfirmationCard";
import StoreBadges from "../../_components/StoreBadge";

// Where the course app is downloaded: Windows from the Microsoft Store, Mac and iPhone from the App Store,
// Android through the Google Play closed test until the release is public.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: locale === "ar" ? "تطبيق MY Hub" : "MY Hub app",
    robots: { index: false, follow: true },
  };
}

export default async function CourseAppPage({ params }) {
  const { locale } = await params;
  const ar = locale === "ar";

  return (
    <ConfirmationCard
      state="wait"
      title={ar ? "تطبيق MY Hub" : "The MY Hub app"}
    >
      <p>
        {ar
          ? "كورس نوشن بيتفتح جوّه تطبيق MY Hub على ويندوز وماك وآيفون وأندرويد، بفيديوهات محمية واختبارات ومشروع تخرج واعتمادية."
          : "The Notion Course opens inside the MY Hub app for Windows, Mac, iPhone and Android, with protected videos, quizzes, a graduation project and a credential."}
      </p>
      <StoreBadges locale={locale} place="app-page" className="mt-8 mx-auto" />
    </ConfirmationCard>
  );
}
