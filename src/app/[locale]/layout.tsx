import { routing } from "@/i18n/routing";
import Footer from "@/shared/components/footer";
import Navbar from "@/shared/components/navbar";
import {
  balooThambi,
  inter,
  rubik,
  tajawal,
} from "@/shared/lib/constants/fonts.constant";
import { ThemeProvider } from "@/shared/providers/theme.context";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import "../globals.css";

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
      <body className="flex min-h-svh flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <NextIntlClientProvider>
            <Navbar />
            <main className="min-h-0 flex-1">{children}</main>
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
