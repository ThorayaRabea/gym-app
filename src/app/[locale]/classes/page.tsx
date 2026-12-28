import { getTranslations } from "next-intl/server";

export default async function ClassesPage() {
  const t = await getTranslations("pages");
  return <h1>{t("classes")}</h1>;
}
