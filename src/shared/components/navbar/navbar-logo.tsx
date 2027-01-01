"use client";
import Image from "next/image";

import { Link } from "@/i18n/navigation";
import { APP_ROUTES } from "@/shared/lib/constants/routes";
import { useTranslations } from "next-intl";

interface NavbarLogoProps {
  onClick?: () => void;
}

export function NavbarLogo({ onClick }: NavbarLogoProps) {
  const t = useTranslations("navbar");

  return (
    <Link
      href={APP_ROUTES.HOME}
      onClick={onClick}
      aria-label={t("logoAriaLabel")}
      className="relative block h-12 w-18 shrink-0 md:h-16 md:w-22"
    >
      <Image
        src="/logo.svg"
        alt={t("logoAlt")}
        fill
        sizes="(min-width: 768px) 88px, 72px"
        loading="eager"
        className="object-contain"
      />
    </Link>
  );
}
