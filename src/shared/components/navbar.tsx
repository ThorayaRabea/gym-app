"use client";

import { useTranslations } from "next-intl";
import { NavbarActions } from "./navbar/navbar-actions";
import { NavbarLinks } from "./navbar/navbar-links";
import { NavbarLogo } from "./navbar/navbar-logo";
import { NavbarMobileDrawer } from "./navbar/navbar-mobile-drawer";
import { NavbarPreferences } from "./navbar/navbar-preferences";

interface NavbarProps {
  isAuthenticated?: boolean;
}

export default function Navbar({ isAuthenticated = false }: NavbarProps) {
  const t = useTranslations("navbar");

  return (
    <header className="relative z-40 w-full bg-transparent">
      <nav
        aria-label={t("primaryNavigation")}
        className="container flex items-center justify-between py-4 md:py-6"
      >
        <NavbarLogo />

        <NavbarLinks variant="desktop" />

        <div className="flex items-center gap-3">
          <NavbarPreferences />

          <div className="hidden md:flex md:items-center">
            <NavbarActions isAuthenticated={isAuthenticated} layout="row" />
          </div>

          <NavbarMobileDrawer isAuthenticated={isAuthenticated} />
        </div>
      </nav>
    </header>
  );
}
