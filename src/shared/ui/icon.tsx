import type { CSSProperties } from "react";
import { type IconSrc } from "@/shared/constants/icon";

interface IconProps {
  icon: IconSrc;
  className?: string;
}

function resolveIconSrc(icon?: string) {
  if (!icon) return undefined;
  return icon.startsWith("/") ? icon : `/${icon}`;
}

export default function Icon({ icon, className = "size-5" }: IconProps) {
  const iconStr = resolveIconSrc(icon);

  const maskStyle: CSSProperties = {
    maskImage: `url(${iconStr})`,
    maskRepeat: "no-repeat",
    maskPosition: "center",
    maskSize: "contain",
    WebkitMaskImage: `url(${iconStr})`,
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    WebkitMaskSize: "contain",
  };

  return (
    <span
      aria-hidden="true"
      data-slot="icon"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={maskStyle}
    ></span>
  );
}
