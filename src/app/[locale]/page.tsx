import Hero from "@/features/home/components/hero";
import Image from "next/image";
import { IMAGES } from "@/shared/constants/image";
import ScrollingTicker from "@/features/home/components/scrolling-ticker";

export default async function HomePage() {
  return (
    <main className="relative isolate">
      <div className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.background}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="bg-bg-subtle/60 backdrop-blur-glass-strong absolute inset-0" />
      </div>
      <Hero />
      <ScrollingTicker />
      <div className="h-[3365px]"></div>
    </main>
  );
}
