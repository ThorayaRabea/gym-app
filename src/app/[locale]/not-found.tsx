"use client";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

export default function NotFound() {
  return (
    <main className="bg-bg-plain flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-12">
      <section className="relative flex w-full max-w-2xl flex-col items-center text-center">
        {/* Decorative Background */}
        <div
          aria-hidden="true"
          className="bg-bg-primary-faint pointer-events-none absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        />

        {/* 404 Illustration */}
        <div className="relative select-none">
          <span
            aria-hidden="true"
            className="text-text-primary text-[120px] leading-none font-extrabold tracking-tighter opacity-10 sm:text-[200px]"
          >
            404
          </span>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="border-border-primary-faint bg-bg-primary-fade shadow-orange-soft flex size-24 items-center justify-center rounded-full border sm:size-32">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="text-text-primary size-12 sm:size-16"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="m16.5 16.5 4 4M8.5 11h5M11 8.5v5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative mt-6 space-y-3">
          <span className="text-text-primary text-xs font-bold tracking-[0.25em] uppercase">
            404 Error
          </span>

          <h1 className="text-text-plain text-2xl font-bold sm:text-4xl">
            Oops! Page not found
          </h1>

          <p className="text-text-muted mx-auto max-w-md text-sm leading-7 sm:text-base">
            The page you&apos;re looking for does&apos;t exist
          </p>
        </div>

        {/* Back Home */}
        <div className="relative mt-8">
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
