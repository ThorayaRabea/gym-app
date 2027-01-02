---
trigger: glob
description: Component architecture — categories, structure, skeletons, loading/error/empty states
globs: "src/features/**/components/**, src/features/**/layout/**, src/features/**/skeletons/**, src/shared/**, src/shared/skeletons/**"
---

# Component Architecture

## Component Categories

| Folder                                | Purpose                                                                 | Example                                      |
| ------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------- |
| `shared/components/`                  | Generic, small, highly reusable, or cards used by more than one feature | `headline.tsx`, `workout-card.tsx`           |
| `features/<feature-name>/components/` | Feature-specific, less customizable                                     | `workout-detail.tsx`, `meal-ingredients.tsx` |
| `features/<feature-name>/skeletons/`  | Feature skeleton loaders                                                | `workout-card.skeleton.tsx`                  |
| `shared/skeletons/`                   | Base skeleton building blocks                                           | `bar.skeleton.tsx`, `circle.skeleton.tsx`    |
| `shared/layout/`                      | Global persistent UI                                                    | `navbar.tsx`, `footer.tsx`                   |
| `features/<feature-name>/layout/`     | Feature-level layout UI                                                 | `auth-header.tsx`, `account-sidebar.tsx`     |
| `shared/ui/`                          | shadcn generated — never edit                                           | `button.tsx`, `input.tsx`                    |

A card used by more than one feature (for example a workout or meal-plan card used on Home, listing, and detail) lives in `shared/components/` in a file named after the component (for example `shared/components/workout-card.tsx`, `shared/components/meal-plan-card.tsx`).

`app/` contains only route files (`page.tsx`, `layout.tsx`, `loading.tsx`, …). Components live in `features/` or `shared/`, never in `app/`.

Set the shadcn `components.json` aliases to match: `ui` → `@/shared/ui`, `components` → `@/shared/components`, `utils` → `@/shared/lib/utils/cn.util`.

---

## Props Pattern

Every component that accepts props must have an explicit typed interface. Always pass all required props — never assume defaults unless the prop is explicitly marked optional.

```typescript
// ✅ Good
interface WorkoutCardProps {
  workout: IWorkout;
  className?: string;
  onExplore?: (id: string) => void;
}

export function WorkoutCard({
  workout,
  className,
  onExplore,
}: WorkoutCardProps) {
  // ...
}
```

---

## Loading / Error / Empty States

Server-side fetching is the default. Every data-driven component still accounts for all three states:

- **Default (Server Component):** loading = `<Suspense>` fallback skeleton, error = route segment `error.tsx`, empty = handled inside the `async` Server Component.

```typescript
// src/app/[locale]/workouts/page.tsx — Server Component, no "use client"
import { Suspense } from "react";

import { WorkoutList } from "@/features/workouts/components/workout-list";
import { WorkoutListSkeleton } from "@/features/workouts/skeletons/workout-list.skeleton";

export default function WorkoutsPage() {
  return (
    <section>
      <Suspense fallback={<WorkoutListSkeleton />}>
        <WorkoutList />
      </Suspense>
    </section>
  );
}

// src/features/workouts/components/workout-list.tsx — async Server Component
import { getWorkouts } from "@/features/workouts/lib/apis/workout.api";
import { WorkoutCard } from "@/shared/components/workout-card";

export async function WorkoutList() {
  const workouts = await getWorkouts();

  // Empty state
  if (!workouts.length) return <EmptyState title="No workouts found" />;

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {workouts.map((workout) => (
        <li key={workout.id}>
          <WorkoutCard workout={workout} />
        </li>
      ))}
    </ul>
  );
}
```

- **Exception (Client Component):** use client-side fetching only when forced by client state, interactivity, or real-time updates. Handle `isLoading`, `isError`, and empty states inside the component, and query a same-origin Route Handler via a `*-query.ts` helper (never import `*.api.ts` in `"use client"`).

```typescript
// src/features/workouts/components/workout-live-list.tsx
"use client";

import { useQuery } from "@tanstack/react-query";

import { WorkoutCard } from "@/shared/components/workout-card";
import { fetchWorkouts } from "../lib/apis/workout-query";
import { queryKeys } from "../lib/constants/query-keys.constant";
import type { IWorkoutFilters } from "../lib/types/workout.types";
import { WorkoutListSkeleton } from "../skeletons/workout-list.skeleton";

export function WorkoutLiveList({ filters }: { filters: IWorkoutFilters }) {
  // Query
  const {
    data: workouts,
    isLoading,
    isError,
  } = useQuery({
    queryKey: queryKeys.workouts.list(filters),
    queryFn: () => fetchWorkouts(filters),
  });

  // Loading state
  if (isLoading) return <WorkoutListSkeleton />;

  // Error state
  if (isError) return <ErrorState message="Failed to load workouts" />;

  // Empty state
  if (!workouts?.length) return <EmptyState title="No workouts found" />;

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {workouts.map((workout) => (
        <li key={workout.id}>
          <WorkoutCard workout={workout} />
        </li>
      ))}
    </ul>
  );
}
```

---

## Skeleton Pattern

Create a skeleton for every data-driven component. Place it in `features/<feature-name>/skeletons/<component-name>.skeleton.tsx`.

Build feature skeletons from the base pieces in `shared/skeletons/`, which themselves use `shared/ui/skeleton`.

```typescript
// shared/skeletons/bar.skeleton.tsx
import { Skeleton } from "@/shared/ui/skeleton";
import { cn } from "@/shared/lib/utils/cn.util";

interface BarSkeletonProps {
  className?: string;
}

export function BarSkeleton({ className }: BarSkeletonProps) {
  return <Skeleton className={cn("h-4 rounded", className)} />;
}

// features/workouts/skeletons/workout-card.skeleton.tsx
import { Card, CardContent } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";
import { BarSkeleton } from "@/shared/skeletons/bar.skeleton";

export function WorkoutCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <CardContent className="space-y-2 p-4">
        <BarSkeleton className="w-3/4" />
        <BarSkeleton className="w-1/2" />
      </CardContent>
    </Card>
  );
}

// Feature list skeleton
export function WorkoutListSkeleton() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* Index as key is acceptable here — items are static placeholders with no identity or state */}
      {Array.from({ length: 6 }).map((_, i) => (
        <li key={i}>
          <WorkoutCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
```

---

## Dialog Pattern

```typescript
// shared/components/confirm-dialog.tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/alert-dialog";
import { buttonVariants } from "@/shared/ui/button";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onConfirm: () => void;
  isPending?: boolean;
  variant?: "default" | "destructive";
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
  isPending,
  variant = "default",
}: ConfirmDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isPending}
            className={
              variant === "destructive"
                ? buttonVariants({ variant: "destructive" })
                : ""
            }
          >
            {isPending ? "Loading..." : "Confirm"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

## Refs

Any component that wraps a shadcn (`shared/ui`) component must accept a `ref` prop and pass it to that component. Use the React 19 `ref` prop, not `forwardRef`.

```typescript
type SearchInputProps = React.ComponentProps<typeof Input>;

export function SearchInput({ className, ref, ...props }: SearchInputProps) {
  return <Input ref={ref} className={cn("w-full", className)} {...props} />;
}
```

---

## Rules Summary

- ✅ Match the component to its correct category folder (cards used across multiple features live in `shared/components/`)
- ✅ Server-first for data-driven components: `<Suspense>` fallback skeleton, `error.tsx` for errors, empty state inside the component; client-side exceptions handle `isLoading`, `isError`, and empty states
- ✅ Every data-driven component has a matching skeleton in `skeletons/`
- ✅ All required props must always be passed — unless explicitly optional
- ✅ Use `key={item.id}` — never `key={index}`
- ✅ Accept and forward `className` prop for composability
- ✅ Components that wrap a shadcn component accept and forward `ref`
- ❌ Never use `React.FC` type — use regular function declarations
- ❌ Never import from a sibling feature folder — promote to `shared/components/`
- ❌ Never edit files inside `shared/ui/`
