"use client";

import { cn } from "@/shared/lib/utils";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { NavbarActions, ProfileIconButton } from "./navbar-actions";
import { NavbarLinks } from "./navbar-links";
import { NavbarLogo } from "./navbar-logo";

interface NavbarMobileDrawerProps {
  isAuthenticated: boolean;
}

export function NavbarMobileDrawer({
  isAuthenticated,
}: NavbarMobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("navbar");

  const closeDrawer = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="flex items-center gap-3 md:hidden">
      {isAuthenticated && <ProfileIconButton />}

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={t("openMenu")}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        className="bg-primary hover:bg-primary-hover inline-flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-colors"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-label={t("mobileNavigation")}
        className={cn(
          "fixed inset-0 z-50 flex transition-[visibility] duration-300 motion-reduce:transition-none",
          isOpen ? "visible" : "pointer-events-none invisible",
        )}
      >
        <div
          aria-hidden="true"
          onClick={closeDrawer}
          className={cn(
            "fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ease-out motion-reduce:transition-none",
            isOpen ? "opacity-100" : "opacity-0",
          )}
        />

        <aside
          className={cn(
            "bg-bg-subtle/95 relative z-10 flex h-full w-72 max-w-[80vw] flex-col justify-between p-6 shadow-xl backdrop-blur-md transition-transform duration-300 ease-out motion-reduce:transition-none",
            isOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full",
          )}
        >
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <NavbarLogo onClick={closeDrawer} />
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={t("closeMenu")}
                className="text-foreground hover:text-primary inline-flex size-9 items-center justify-center rounded-full transition-colors"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <NavbarLinks variant="mobile" onNavigate={closeDrawer} />
          </div>

          {!isAuthenticated && (
            <div className="border-border border-t pt-6">
              <NavbarActions
                isAuthenticated={false}
                layout="column"
                onAction={closeDrawer}
              />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
