import { Suspense, ViewTransition, type ReactNode } from "react";

type SuspenseRevealProps = {
  children: ReactNode;
  fallback: ReactNode;
};

export function SuspenseReveal({ children, fallback }: SuspenseRevealProps) {
  return (
    <Suspense
      fallback={
        <ViewTransition exit="skeleton-exit" default="none">
          {fallback}
        </ViewTransition>
      }
    >
      <ViewTransition enter="content-enter" default="none">
        {children}
      </ViewTransition>
    </Suspense>
  );
}
