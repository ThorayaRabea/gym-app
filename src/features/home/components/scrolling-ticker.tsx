import { ICONS } from "@/shared/constants/icon";
import Image from "next/image";
import { useTranslations } from "next-intl";

const features = [
  "online-trainers",
  "personal-training",
  "live-classes",
  "personal-trainers",
] as const;
// Three cycles make each list wider than a 2560px viewport in both locales.
const repeats = 3;
const items = Array.from({ length: repeats }, () => features).flat();

export default function ScrollingTicker() {
  const t = useTranslations("hero.marquee");

  return (
    <div className="text-text-inverse dark:text-text-plain bg-bg-primary h-21.5 overflow-hidden">
      <div className="marquee-track ltr:animate-marquee-ltr rtl:animate-marquee-rtl flex h-full w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 gap-4 pe-4"
          >
            {items.map((feature, index) => (
              <li
                key={`${copy}-${feature}-${index}`}
                aria-hidden={
                  copy === 0 && index >= features.length ? true : undefined
                }
                className="flex items-center gap-4 text-2xl leading-9 font-bold whitespace-nowrap uppercase"
              >
                {t(feature)}
                <span>
                  <Image src={ICONS.star} alt="" width={20} height={20} />
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
