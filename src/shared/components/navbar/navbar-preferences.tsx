"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import {
  parseTheme,
  themeModes,
  useTheme,
} from "@/shared/providers/theme.context";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Globe, Monitor, Moon, SlidersHorizontal, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

const localeOptions = [
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
] as const;

export function NavbarPreferences() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label={t("navbar.preferences")}
            className="border-border-plain/70 hover:border-primary hover:text-primary size-10 rounded-full"
          />
        }
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-1.5">
            <Globe className="size-3.5" aria-hidden="true" />
            <span>{t("language")}</span>
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={locale}
            onValueChange={(nextLocale) => {
              if (nextLocale && nextLocale !== locale) {
                router.replace(pathname, { locale: nextLocale });
              }
            }}
          >
            {localeOptions.map((option) => (
              <DropdownMenuRadioItem key={option.value} value={option.value}>
                {option.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("theme.label")}</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={theme}
            onValueChange={(nextTheme) => {
              if (nextTheme) {
                setTheme(parseTheme(nextTheme));
              }
            }}
          >
            {themeModes.map((mode) => {
              const Icon = themeIcons[mode];
              return (
                <DropdownMenuRadioItem key={mode} value={mode}>
                  <Icon className="size-4" aria-hidden="true" />
                  <span>{t(`theme.${mode}`)}</span>
                </DropdownMenuRadioItem>
              );
            })}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
