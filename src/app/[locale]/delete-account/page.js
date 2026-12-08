import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import LegalDocument from "../_components/LegalDocument";

// Google Play asks for a public page that explains how to delete a MY Hub account.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isArabic = locale === "ar";
  const siteUrl = "https://www.mostafayasser.com";

  const title = isArabic ? "حذف حساب MY Hub" : "Delete your MY Hub account";
  const description = isArabic
    ? "إزاي تمسح حسابك في تطبيق MY Hub، وإيه البيانات اللي بتتمسح واللي بتفضل."
    : "How to delete your MY Hub account, which data is deleted and what we keep.";

  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/${locale}/delete-account` },
    openGraph: { title, description, url: `${siteUrl}/${locale}/delete-account`, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function DeleteAccount({ params }) {
  const { locale: requestLocale } = use(params);
  setRequestLocale(requestLocale);
  return <LegalDocument namespace="DeleteAccountPage" />;
}
