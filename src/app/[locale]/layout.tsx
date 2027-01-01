import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";

import { routing } from "@/i18n/routing";
import { LocaleSwitcher } from "@/shared/components/locale-switcher";
import { ThemeProvider } from "@/shared/providers/theme.context";
import { ThemeMode } from "@/shared/components/theme-mode";

import {
  parseResolved,
  parseTheme,
  resolveTheme,
  systemCookie,
  themeCookie,
} from "@/shared/lib/utils/theme.util";

import {
  balooThambi,
  tajawal,
  rubik,
  inter,
} from "@/shared/lib/constants/fonts.constant";

import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const cookieStore = await cookies();

  const initialTheme = parseTheme(cookieStore.get(themeCookie)?.value ?? null);

  const initialSystemTheme = parseResolved(
    cookieStore.get(systemCookie)?.value ?? null,
  );

  const resolvedTheme = resolveTheme(initialTheme, initialSystemTheme);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${balooThambi.variable} ${rubik.variable} ${tajawal.variable} ${inter.variable} ${resolvedTheme}`}
    >
      <body suppressHydrationWarning>
        <ThemeProvider
          initialTheme={initialTheme}
          initialSystemTheme={initialSystemTheme}
        >
          <NextIntlClientProvider>
            <header className="flex flex-wrap items-center justify-between">
              <LocaleSwitcher />
              <ThemeMode />
            </header>

            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
