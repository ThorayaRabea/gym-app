import { getTranslations } from "next-intl/server";

export default async function AboutPage() {
  const t = await getTranslations("pages");
  return <h1>{t("about")}</h1>;
}
