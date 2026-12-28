"use client";

import { useTranslations } from "next-intl";
import { Monitor, Moon, Sun } from "lucide-react";
import {
  parseTheme,
  themeModes,
  useTheme,
} from "@/shared/providers/theme.context";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group";

const icons = { light: Sun, system: Monitor, dark: Moon } as const;

export function ThemeMode() {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();

  return (
    <ToggleGroup
      aria-label={t("label")}
      value={[theme]}
      onValueChange={(value) => {
        const next = value[0];
        if (next) setTheme(parseTheme(next));
      }}
      className="rounded-full border p-1"
    >
      {themeModes.map((mode) => {
        const Icon = icons[mode];
        return (
          <ToggleGroupItem
            key={mode}
            value={mode}
            aria-label={t(mode)}
            title={t(mode)}
            className="rounded-full"
          >
            <Icon aria-hidden="true" className="size-4" />
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
