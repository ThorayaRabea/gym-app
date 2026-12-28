import { getTranslations } from "next-intl/server";

export default async function HealthyPage() {
  const t = await getTranslations("pages");
  return <h1>{t("healthy")}</h1>;
}
