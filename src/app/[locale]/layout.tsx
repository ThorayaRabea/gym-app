import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";
import { LocaleSwitcher } from "@/shared/components/locale-switcher";
import { ThemeProvider } from "@/shared/providers/theme.context";
import { ThemeMode } from "@/shared/components/theme-mode";
import {
  balooThambi,
  tajawal,
  rubik,
  inter,
} from "@/shared/lib/constants/fonts.constant";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${balooThambi.variable} ${rubik.variable} ${tajawal.variable} ${inter.variable}`}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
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
