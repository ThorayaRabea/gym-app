---
trigger: model_decision
description: Where files and folders go: features/shared structure, lib conventions, assets, i18n, app directory
---

# Folder Structure Guidelines

## 1. Root Structure

The project must follow this structure:

```text
project-root/
├── public/
│   └── assets/
│       ├── icons/
│       ├── images/
│       └── fonts/
│
├── src/
    ├── auth.ts
    ├── proxy.ts
    ├── route.ts
    │
    ├── assets/
    │   ├── icons/
    │   ├── images/
    │   └── fonts/
    │
    ├── i18n/
    │   ├── messages/
    │   │   ├── en.json
    │   │   └── ar.json
    │   ├── request.ts
    │   ├── routing.ts
    │   └── navigation.ts
    │
    ├── providers/
    │   └── next-auth.provider.tsx
    │
    ├── features/
    │   └── <feature-name>/
    │
   ├── shared/
    │
    └── app/

```

## 2. Public Directory

The `public` directory contains static files served directly from the root URL.

### Structure

```text
public/
└── assets/
    ├── icons/
    ├── images/
    └── fonts/
```

### Responsibilities

- `icons`: Publicly accessible icon files.
- `images`: Publicly accessible images.
- `fonts`: Publicly accessible font files.

Do not place application source code inside `public`.

## 3. Source Assets

The `src/assets` directory contains assets bundled and imported by application code.

### Structure

```text
src/assets/
├── icons/
├── images/
└── fonts/
```

Keep public static assets separate from imported application assets.

## 4. Internationalization (i18n)

The `src/i18n` directory contains internationalization configuration and translation resources.

### Structure

```text
i18n/
├── messages/
│   ├── en.json
│   └── ar.json
├── request.ts
├── routing.ts
└── navigation.ts
```

### Responsibilities

- `messages`: Contains translation JSON files for each supported language.
- `request.ts`: Handles locale configuration and translation loading for requests.

Keep translation resources organized by language.

## 5. Features Directory

The `features` directory contains all application features.

Each feature must have its own directory using `kebab-case`.

### Structure

```text
features/
└── <feature-name>/
    ├── routes/
    ├── components/
    ├── layout/
    ├── context/
    ├── skeletons/
    ├── hooks/
    ├── actions/          # auth feature only
    │
    └── lib/
        ├── constants/
        ├── schemas/
        ├── types/
        ├── utils/
        ├── services/
        ├── apis/
        └── actions/      # all features except auth
```

### Folder Responsibilities

- `routes`: Contains route components related to the feature.
- `context`: Contains feature-specific context and store providers.
- `lib`: Contains reusable logic and supporting modules specific to the feature.

## 6. Shared Directory

The `shared` directory contains code reused globally across different features.

### Structure

```text
shared/
├── routes/
├── components/
├── layout/
├── context/
├── skeletons/
├── ui/
├── hooks/
│
└── lib/
    ├── constants/
    ├── schemas/
    ├── types/
    ├── utils/
    ├── services/
    ├── apis/
    └── actions/
```

### Folder Responsibilities

- `routes`: Contains routes that are not related to a specific feature.
- `context`: Contains global context and store providers.
- `hooks`: Contains global custom hooks.
- `lib`: Contains globally reusable utilities and services.

### Shared Code Rules

- Only place code in `shared` when it is intended to be reused across different features.
- Do not use `shared` as a storage location for unrelated code.
- Avoid duplicating existing shared implementations.

## 7. Lib Directory Conventions

Both feature-level and shared-level `lib` directories follow the same internal organization.

### Constants

```text
constants/
└── <scope-name>.constant.ts
```

Contains constants related to the corresponding scope.

### Types

```text
types/
└── <scope-name>.types.ts
```

Contains TypeScript type definitions. Use `.d.ts` files only for module augmentations (such as `next-auth.d.ts`) and shared API envelope declarations (`src/shared/lib/types/api.d.ts`).

### Utils

```text
utils/
└── <scope-name>.util.ts
```

Contains reusable utility functions.

### Services

```text
services/
└── <scope-name>.service.ts
```

Contains business-related services.

### API Options & Client Queries

```text
apis/
├── <scope-name>.option.ts
└── <scope-name>-query.ts
```

- `.option.ts`: API query and mutation options.
- `-query.ts`: Client-side query helpers using native `fetch()` against same-origin Route Handlers (`app/api/...`).

## 8. Context and Store Organization

Follow the context/store organization shown in the project architecture.

Example naming pattern:

```text
context/
└── <context-name>.context/
    └── store.tsx
```

Use feature-level context for feature-specific state and shared-level context for global state.

## 9. Folder Naming Rules

- All directory names must use `kebab-case`.
- Use lowercase letters.
- Separate multiple words using hyphens.
- Never use PascalCase, camelCase, or snake_case for folder names.

Correct:

```text
user-profile/
workout-details/
meal-plans/
```

Incorrect:

```text
UserProfile/
userProfile/
user_profile/
```

## 10. General Rules

- Follow the documented architecture when creating new files.
- Do not create unnecessary directories.
- Do not move files between architectural layers without a valid reason.
- Keep feature-specific and globally shared code separated.
- When a new file does not fit the documented structure, explain the reason before introducing a new directory.

## 11. Next.js App Directory

### Localized Route Segments

```text
app/
└── [locale]/
    └── <route-name>/
        ├── forbidden.tsx
        ├── unauthorized.tsx
        └── <nested-route>/
            └── page.tsx
```

Nested routes must follow the Next.js App Router directory structure.

### Root App Files

```text
app/
├── unauthorized.tsx
└── forbidden.tsx
```

### File Responsibilities

- `unauthorized.tsx`: Displays authentication-related access errors.
- `forbidden.tsx`: Displays authorization-related access errors.

### Important

- Do not create custom routing systems inside `app`.
- Do not create optional route files unless required.

## 12. Icons & Images

### Icons

- Export icons from Figma as SVG and save them in `public/assets/icons/`, named in kebab-case (for example `dumbbell.svg`).
- Keep one mapper file, `src/shared/lib/constants/icon.constant.ts`, that maps each icon name to its public path. Files in `public/` are referenced by URL path, not imported.
- Components get icons through the mapper, never through hard-coded path strings.
- When adding an icon, add the file and its mapper entry together.
- An SVG rendered through `next/image` does not follow `currentColor` or Tailwind text colors. Export each icon with its final colors. If an icon needs a dark-mode variant, add a separate file and a separate mapper entry.

```ts
// src/shared/lib/constants/icon.constant.ts
export const ICONS = {
  dumbbell: "/assets/icons/dumbbell.svg",
  flame: "/assets/icons/flame.svg",
} as const;
```

```tsx
import Image from "next/image";

import { ICONS } from "@/shared/lib/constants/icon.constant";

<Image src={ICONS.dumbbell} alt="" width={24} height={24} />;
```

Use an empty `alt` for decorative icons and a meaningful `alt` when the icon carries meaning.

### Images

- Download images from Figma into `public/assets/images/`.
- Render them with `next/image` using the public path (for example `/assets/images/hero.png`). See `nextjs.md` and `responsive-layout.md`.

## Type Definitions Rules

- Always separate type definitions from implementation code.
- Store domain and form type definitions in dedicated `.types.ts` files inside the appropriate `types/` directory.
- Reserve `.d.ts` files for module augmentations (such as `next-auth.d.ts`) and shared API envelope declarations (`src/shared/lib/types/api.d.ts`).
- Never define reusable interfaces or types directly inside components, hooks, services, or actions.
- Import types from their dedicated type files wherever they are needed.
- Use descriptive file names based on the related feature or domain.
- Keep types grouped by responsibility and avoid creating one large types file.

### Example

Correct:

```text
features/
└── workouts/
    ├── components/
    │   └── workout-card.tsx
    └── lib/
        └── types/
            └── workout.types.ts
```

```ts
// workout.types.ts
export interface IWorkout {
  id: string;
  name: string;
  activityLevel: string;
}
```

```tsx
// workout-card.tsx
import type { IWorkout } from "../lib/types/workout.types";

interface WorkoutCardProps {
  workout: IWorkout;
}

export function WorkoutCard({ workout }: WorkoutCardProps) {
  return <div>{workout.name}</div>;
}
```

Incorrect:

```tsx
// Defining reusable domain types inside implementation files
export interface IWorkout {
  id: string;
  name: string;
  price: number;
}
```

### Important

- Use `import type` when importing types only.
- Keep implementation logic out of `.types.ts` and `.d.ts` files.
- Do not duplicate type definitions across different files.
- Feature-specific types belong in `features/<feature-name>/lib/types/`.
- Globally shared types belong in `shared/lib/types/`.
