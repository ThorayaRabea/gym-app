"use client";

import { useEffect } from "react";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

interface StorefrontErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function StorefrontError({
  error,
  reset,
}: StorefrontErrorProps) {
  // Translation
  const t = useTranslations("ServerError");

  // Effects
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="bg-bg-plain flex min-h-[80vh] items-center justify-center px-4 py-12">
      <section
        role="alert"
        className="border-border-muted bg-bg-subtle shadow-soft relative flex w-full max-w-lg flex-col items-center overflow-hidden rounded-3xl border px-6 py-12 text-center sm:px-10"
      >
        {/* Decorative Background */}
        <div
          aria-hidden="true"
          className="bg-bg-primary-faint pointer-events-none absolute -top-24 size-64 rounded-full blur-3xl"
        />

        {/* Error Icon */}
        <div className="border-border-primary-faint bg-bg-primary-fade relative mb-7 flex size-20 items-center justify-center rounded-full border">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="text-text-primary size-10"
          >
            <path
              d="M12 8V12M12 16H12.01M10.3 3.86L2.9 17.1A2 2 0 004.64 20h14.72a2 2 0 001.74-2.9L13.7 3.86a2 2 0 00-3.4 0Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="relative space-y-3">
          <span className="border-border-danger-fade bg-bg-danger-fade text-text-danger inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold">
            {t("errorTitle")}
          </span>

          <h1 className="text-text-plain text-2xl font-bold sm:text-3xl">
            {t("errorTitle")}
          </h1>

          <p className="text-text-muted mx-auto max-w-sm text-sm leading-7 sm:text-base">
            {t("errorDescription")}
          </p>
        </div>

        <div className="relative mt-8 w-full max-w-xs">
          <Button onClick={reset}>{t("retry")}</Button>
        </div>
      </section>
    </main>
  );
}
