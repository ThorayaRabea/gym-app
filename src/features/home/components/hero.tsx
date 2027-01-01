import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import Image from "next/image";
import { IMAGES } from "@/shared/constants/image";
import { ICONS } from "@/shared/constants/icon";
import Link from "next/link";

const stats = [
  {
    number: "1200+",
    label: "stats.active-members",
  },
  {
    number: "12+",
    label: "stats.certified-trainers",
  },
  {
    number: "1200+",
    label: "stats.years-of-experience",
  },
] as const;

function ArrowButton() {
  return (
    <span className="bg-bg-primary absolute -inset-e-5 top-1/2 hidden size-9 -translate-y-1/2 place-items-center rounded-full border-2 border-white sm:grid">
      <Image
        className="rtl:-rotate-90"
        src={ICONS.arrow}
        alt="arrow icon"
        width={15}
        height={15}
      />
    </span>
  );
}

export default function Hero() {
  const t = useTranslations("hero");
  return (
    <section className="container pt-26">
      <div className="flex flex-col justify-between sm:flex-row sm:gap-8 lg:gap-16 xl:gap-29.25">
        <div className="flex min-w-0 flex-col gap-4 sm:flex-[0_1_42.5rem] sm:gap-16 sm:pt-17 sm:pb-12">
          <div className="flex flex-col gap-2 sm:gap-6">
            <h1 className="text-text-plain wrap max-w-53 text-2xl font-bold uppercase sm:max-w-170 sm:text-[clamp(1.5rem,5vw,4rem)]">
              {t.rich("title", {
                highlight: (chunks) => (
                  <span className="text-text-primary">{chunks}</span>
                ),
              })}
            </h1>
            <div className="flex gap-4">
              <hr className="bg-bg-primary h-auto w-1 shrink-0 self-stretch rounded-full" />
              <p className="py-1 text-lg leading-7 sm:max-w-150">
                {t("lead-paragraph")}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex min-h-17.5 w-46.5 flex-col gap-1"
              >
                <span className="text-[1.4rem] leading-9 font-bold">
                  {stat.number}
                </span>
                <span className="text-lg leading-7">{t(stat.label)}</span>
              </div>
            ))}
          </div>
          {/* Buttons */}
          <div className="flex flex-wrap justify-between gap-4 sm:justify-normal sm:gap-8 xl:gap-17">
            <Button
              className="relative py-6 font-semibold"
              render={<Link href="/login" />}
              nativeButton={false}
              after={<ArrowButton />}
            >
              {t("start")}
            </Button>
            <Button
              variant="outline"
              className="relative py-6 font-semibold"
              render={<Link href="/classes" />}
              nativeButton={false}
              after={<ArrowButton />}
            >
              {t("explore")}
            </Button>
          </div>
        </div>
        <div className="sm:min-w-0 sm:flex-[0_1_29.1875rem] sm:self-end">
          {/* Image */}
          <Image
            src={IMAGES.hero}
            alt="fit man"
            width={467}
            height={719}
            className="h-auto sm:w-full rtl:-scale-x-100"
          />
        </div>
      </div>
    </section>
  );
}
