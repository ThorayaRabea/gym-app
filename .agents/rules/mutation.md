---
trigger: glob
description: Mutations flow — Server Action, useMutation, and form component integration
globs: "src/features/**/actions/**, src/features/**/lib/actions/**, src/features/**/hooks/**, src/features/**/lib/apis/**"
---

# Mutations Flow

Follow this flow for mutations triggered from Client Components:

```
Server Action  →  useMutation (in component)  →  Form
```

Extract a custom hook under `src/features/<feature-name>/hooks/` only when the same mutation or query logic is reused across components (DRY rule in `.agents/rules/clean-code.md`).

---

## Layer 1 — Server Action

Auth actions live beside the feature root: `src/features/auth/actions/<scope>.action.ts`.

Other features use `src/features/<feature-name>/lib/actions/<scope>.action.ts`.

```typescript
// src/features/auth/actions/forgot-password.action.ts
"use server";

import { forgotPasswordMutation } from "../lib/apis/auth.api";
import { toActionError, type IAuthActionResult } from "./action-result";
import type { IForgotPasswordFormValues } from "../lib/types/forgot-password.types";

export async function forgotPasswordAction(
  values: IForgotPasswordFormValues,
): Promise<IAuthActionResult> {
  try {
    await forgotPasswordMutation(values);
    return { success: true };
  } catch (error) {
    return toActionError(error);
  }
}
```

HTTP calls that an action or a Server Component shares go in `src/features/<feature-name>/lib/apis/<scope>.api.ts`. Call `apiFetch` from the endpoint module to handle headers, auth, and the response envelope. Response types live in `src/shared/lib/types/api.d.ts` (`ISuccessResponse<T>`).

### Refreshing server-fetched data after a mutation (Next 16)

For cached public reads, tag the read and invalidate that tag from the action. Per-user reads use `cache: "no-store"`.

```typescript
// src/features/workouts/lib/apis/workout.api.ts
const result = await apiFetch<IPaginatedPayload<IWorkout>>("/workouts", {
  next: { revalidate: 300, tags: ["workouts"] },
});
```

```typescript
// src/features/workouts/lib/actions/workout.action.ts
"use server";

import { revalidateTag, updateTag } from "next/cache";

// After a successful mutation the user must see right away:
updateTag("workouts"); // Server Actions only; read-your-writes

// Background refresh, stale data may be served briefly:
revalidateTag("workouts", "max"); // second argument is required
```

---

## Layer 2 — `useMutation` in the Component (or Optional Hook)

Call `useMutation` directly in the Client Component, or extract it to `src/features/<feature-name>/hooks/use-<hook-name>.ts` when reused.

Handle `onError` inside the mutation.

`useRouter` comes from `@/i18n/navigation`. `useSearchParams` still comes from `next/navigation`.

---

## Layer 3 — Form Component

Place the form in `src/features/<feature-name>/components/<component-name>.tsx`.

Follow the component order in `.agents/rules/clean-code.md`, and connect inputs with `Controller` and `Field` from `@/shared/ui/field` (per `.agents/rules/forms.md`).

```typescript
// src/features/auth/components/forgot-password-request-form.tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";

import { useRouter } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { forgotPasswordAction } from "../actions/forgot-password.action";
import { createForgotPasswordSchema } from "../lib/schemas/forgot-password.schema";
import type { IForgotPasswordFormValues } from "../lib/types/forgot-password.types";

export function ForgotPasswordRequestForm() {
  // Translation
  const t = useTranslations("ForgotPassword");

  // Navigation
  const router = useRouter();

  // Mutation
  const { isPending, mutate: forgotPassword } = useMutation({
    mutationFn: (values: IForgotPasswordFormValues) =>
      forgotPasswordAction(values),
    onSuccess: () => {
      router.push("/login");
    },
    onError: () => {
      // Handle error
    },
  });

  // Form
  const form = useForm<IForgotPasswordFormValues>({
    resolver: zodResolver(
      createForgotPasswordSchema({ emailInvalid: t("emailInvalid") }),
    ),
    defaultValues: { email: "" },
  });

  // Functions
  function onSubmit(values: IForgotPasswordFormValues) {
    forgotPassword(values);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FieldGroup>
        {/* Email */}
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="forgot-email">{t("email")}</FieldLabel>
              <Input
                {...field}
                id="forgot-email"
                type="email"
                autoComplete="email"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isPending}>
          {isPending ? t("submitting") : t("submit")}
        </Button>
      </FieldGroup>
    </form>
  );
}
```

---

## APIs vs Actions

|                 | `lib/apis/`                                                    | `actions/`                                              |
| --------------- | -------------------------------------------------------------- | ------------------------------------------------------- |
| **Runs on**     | Server, when called from a Server Component or a Server Action | Server only (`"use server"`)                            |
| **Called from** | Server Components, Server Actions, Route Handlers              | Client Components (via `useMutation`, or a shared hook) |
| **Use for**     | HTTP calls (any method) and shared request functions           | Mutations triggered from the client                     |

Auth is the exception for the folder: its actions are `src/features/auth/actions/`, not `lib/actions/`.

---

## Query Key Factory

Centralize query keys in `src/features/<feature-name>/lib/constants/<scope>.constant.ts`, or in `src/shared/lib/constants/` when more than one feature uses them.

```typescript
// src/features/workouts/lib/constants/query-keys.constant.ts
export const queryKeys = {
  workouts: {
    all: ["workouts"] as const,
    list: (filters?: IWorkoutFilters) => ["workouts", "list", filters] as const,
    detail: (id: string) => ["workouts", "detail", id] as const,
  },
} as const;
```

---

## Read Queries (Client-side)

`useQuery` may be called directly in a Client Component (extract a custom hook only for reuse). Client-side queries must call a `*-query.ts` helper using native `fetch()` against a same-origin Route Handler (`app/api/...`) — never import a `*.api.ts` file from a `"use client"` module.

```typescript
// src/features/workouts/lib/apis/workout-query.ts
import type { IWorkout, IWorkoutFilters } from "../types/workout.types";

export async function fetchWorkouts(
  filters: IWorkoutFilters,
): Promise<IWorkout[]> {
  const params = new URLSearchParams();
  if (filters.muscleGroup) params.set("muscleGroup", filters.muscleGroup);

  const response = await fetch(`/api/workouts?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to load workouts");
  return response.json();
}
```

```typescript
// Inside a "use client" component (or reusable hook)
const { data: workouts } = useQuery({
  queryKey: queryKeys.workouts.list(filters),
  queryFn: () => fetchWorkouts(filters),
  staleTime: 1000 * 60 * 5,
});
```

---

## Rules Summary

- ✅ Server Actions for mutations triggered from Client Components
- ✅ `useMutation` and `useQuery` may be called directly in components; extract a custom hook only for reuse
- ✅ Always handle `onError` in mutations
- ✅ Use `apiFetch` in `*.api.ts` (server-only) and native `fetch()` in `*-query.ts` for same-origin client queries
- ✅ `lib/apis/` for HTTP calls. Actions for mutations from Client Components
- ✅ Centralize query keys in a constants file
- ✅ After a mutation that affects cached public data, call `updateTag(tag)` (or `revalidateTag(tag, "max")` / `revalidatePath`) inside the action
- ❌ Never fetch in `useEffect`
- ❌ Never filter or sort on the client when the server can do it
