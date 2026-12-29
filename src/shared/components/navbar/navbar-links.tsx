"use client";

import { Link } from "@/i18n/navigation";
import { navbarLinks } from "@/shared/lib/constants/routes";
import { getPathName } from "@/shared/lib/get-pathname";
import { cn } from "@/shared/lib/utils";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

interface NavbarLinksProps {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}

export function NavbarLinks({
  variant = "desktop",
  onNavigate,
}: NavbarLinksProps) {
  const pathname = usePathname();
  const currentPath = getPathName(pathname);
  const t = useTranslations("navbar");

  return (
    <ul
      className={cn(
        variant === "desktop"
          ? "hidden items-center gap-7 md:flex"
          : "flex flex-col gap-5",
      )}
    >
      {navbarLinks.map((link) => {
        const isActive = currentPath === link.path;

        return (
          <li key={link.path}>
            <Link
              href={link.path}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "font-baloo font-bold transition-colors",
                variant === "desktop" ? "text-lg" : "text-xl",
                isActive
                  ? "text-primary"
                  : "text-foreground hover:text-primary",
              )}
            >
              {t(`links.${link.key}`)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
