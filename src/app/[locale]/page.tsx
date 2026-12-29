import { LocaleSwitcher } from "@/shared/components/locale-switcher";
import { ThemeMode } from "@/shared/components/theme-mode";
import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations();

  return (
    <h1>
      {t("welcome")}
      <LocaleSwitcher />
      <ThemeMode />
    </h1>
  );
}
