"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <div className="p-4">
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href={pathname} locale={nextLocale} />}
      >
        {nextLocale === "ar" ? "العربية" : "English"}
      </Button>
    </div>
  );
}
