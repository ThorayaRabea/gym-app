import { Link } from "@/i18n/navigation";
import { APP_ROUTES } from "@/shared/lib/constants/routes";
import { Mail, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="bg-bg-plain text-text-plain w-full transition-colors">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand & Tagline */}
          <div className="flex flex-col items-start gap-4">
            <Link
              href={APP_ROUTES.HOME}
              aria-label={t("logoAriaLabel")}
              className="relative block h-14 w-20 shrink-0 md:h-16 md:w-22"
            >
              <Image
                src="/logo.svg"
                alt={t("logoAlt")}
                fill
                sizes="(min-width: 768px) 88px, 80px"
                className="object-contain"
              />
            </Link>
            <p className="text-text-default/90 max-w-60 text-sm leading-relaxed md:text-base">
              {t("tagline")}
            </p>
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-5">
            <h2 className="text-text-heading text-base font-bold tracking-wide uppercase md:text-lg">
              {t("contactUs")}
            </h2>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+91123456789"
                  className="group hover:text-primary inline-flex items-center gap-3.5 text-sm transition-colors md:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="border-border-plain/70 dark:border-border-image group-hover:border-primary inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors"
                  >
                    <Phone className="size-4 fill-current" />
                  </span>
                  <span dir="ltr">{t("phone")}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@gmail.com"
                  className="group hover:text-primary inline-flex items-center gap-3.5 text-sm transition-colors md:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="border-border-plain/70 dark:border-border-image group-hover:border-primary inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors"
                  >
                    <Mail className="size-4" />
                  </span>
                  <span dir="ltr">{t("email")}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Our Gym Timing */}
          <div className="flex flex-col gap-5">
            <h2 className="text-text-heading text-base font-bold tracking-wide uppercase md:text-lg">
              {t("gymTiming")}
            </h2>
            <div className="text-text-default/90 flex flex-col gap-3 text-sm md:text-base">
              <p>{t("weekdays")}</p>
              <p>{t("weekends")}</p>
            </div>
          </div>

          {/* Our Location */}
          <div className="flex flex-col gap-5">
            <h2 className="text-text-heading text-base font-bold tracking-wide uppercase md:text-lg">
              {t("location")}
            </h2>
            <address className="text-text-default/90 max-w-60 text-sm leading-relaxed not-italic md:text-base">
              {t("address")}
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
}
