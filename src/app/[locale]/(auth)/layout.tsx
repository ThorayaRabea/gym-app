import Image from "next/image";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { IMAGES } from "@/shared/lib/constants/image";
import { LocaleSwitcher } from "@/shared/components/locale-switcher";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("auth");

  return (
    <section className="text-text-plain relative isolate min-h-screen w-full overflow-hidden">
      {/* Background image (decorative) */}
      <Image
        src={IMAGES.authLayout}
        alt={t("auth-background")}
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="bg-bg-subtle/60 absolute inset-0 -z-10 backdrop-blur-xl dark:backdrop-blur-2xl"
      />

      <div className="grid min-h-screen w-full grid-cols-1 md:grid-cols-2">
        {/* Left side */}
        <aside className="relative hidden min-h-screen flex-col items-center justify-between px-8 py-12 md:flex">
          <Image
            src={IMAGES.logo}
            alt={t("logoAlt")}
            width={220}
            height={140}
          />

          <Image
            src={IMAGES.auth}
            alt={t("heroImageAlt")}
            width={560}
            height={560}
            sizes="(min-width: 768px) 40vw, 0px"
            className="h-auto w-full max-w-140 object-contain"
          />
        </aside>

        {/* Right side */}
        <main className="md:border-border-primary-fade relative flex min-h-screen flex-col px-6 py-6 sm:px-12 md:border-s md:px-14 lg:px-20">
          <div className="flex w-full items-center justify-end gap-2">
            <Suspense
              fallback={
                <span className="inline-block h-6" aria-hidden="true" />
              }
            >
              <LocaleSwitcher />
            </Suspense>
          </div>

          <div className="mx-auto my-auto flex w-full max-w-lg flex-col items-center gap-8 py-6">
            {/* Logo shown only where the left column is hidden */}
            <Image
              src={IMAGES.logo}
              alt={t("logoAlt")}
              width={140}
              height={90}
              className="md:hidden"
            />

            {children}
          </div>
        </main>
      </div>
    </section>
  );
}
