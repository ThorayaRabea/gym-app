import { ICONS } from "@/shared/constants/icon";
import Image from "next/image";
import { useTranslations } from "next-intl";

const features = [
  "online-trainers",
  "personal-training",
  "live-classes",
  "personal-trainers",
] as const;
const items = [...features, ...features];

export default function ScrollingTicker() {
  const t = useTranslations("hero.marquee");

  return (
    <div className="text-text-inverse dark:text-text-plain bg-bg-primary h-21.5 overflow-hidden">
      <div className="marquee-track ltr:animate-marquee-ltr rtl:animate-marquee-rtl flex h-full w-max">
        <ul className="flex shrink-0 gap-4 pe-4">
          {items.map((feature, index) => (
            <li
              key={`${feature}-${index}`}
              aria-hidden={index >= features.length}
              className="flex items-center gap-4 text-2xl leading-9 font-bold whitespace-nowrap uppercase"
            >
              {t(feature)}
              <span>
                <Image src={ICONS.star} alt="" width={20} height={20} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
