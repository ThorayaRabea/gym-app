"use client";

import Image from "next/image";

export default function Loading() {
  return (
    <main className="bg-bg-plain flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="relative flex size-24 items-center justify-center">
        <div className="border-border-primary-faint border-t-text-primary absolute inset-0 animate-spin rounded-full border-4" />

        <div className="relative size-18">
          <Image
            src="/logo.svg"
            alt="Logo"
            fill
            sizes="72px"
            priority
            className="object-contain"
          />
        </div>
      </div>
    </main>
  );
}
