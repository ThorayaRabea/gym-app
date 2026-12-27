
---
applyTo: "**/*"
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
│   ├── auth.ts
│   ├── proxy.ts
│   ├── route.ts
│   │
│   ├── assets/
│   │   ├── icons/
│   │   ├── images/
│   │   └── fonts/
│   │
│   ├── i18n/
│   │   ├── messages/
│   │   │   ├── en.json
│   │   │   └── ar.json
│   │   ├── request.ts
│   │   ├── routing.ts
│   │   └── navigation.ts
│   │
│   ├── features/
│   │   └── <feature-name>/
│   │
│   ├── shared/
│   │
│   └── app/
│
└── .github/
    ├── copilot-instructions.md
    └── instructions/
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
- `routing.ts`: Defines locale-aware routing configuration.
- `navigation.ts`: Provides navigation utilities integrated with internationalized routing.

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

- `routes`: Contains route components related to the feature.
- `components`: Contains feature-specific UI components.
- `layout`: Contains layout components related to the feature.
- `context`: Contains feature-specific context and store providers.
- `skeletons`: Contains loading skeleton components.
- `hooks`: Contains custom hooks related to the feature.
- `lib`: Contains reusable logic and supporting modules specific to the feature.

### Feature Isolation

- Keep feature-specific code inside its feature directory.
- Do not place feature-specific components inside `shared`.
- Avoid importing internal implementation details from other features.
- Move code to `shared` only when it is genuinely reusable across features.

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
- `components`: Contains globally reusable components.
- `layout`: Contains global layout components.
- `context`: Contains global context and store providers.
- `skeletons`: Contains globally reusable skeleton components.
- `ui`: Contains design system UI components.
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

### Schemas

```text
schemas/
└── <scope-name>.schema.ts
```

Contains validation schemas.

### Types

```text
types/
└── <scope-name>.d.ts
```

Contains TypeScript type declarations and definitions.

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

### APIs

```text
apis/
├── <scope-name>.api.ts
├── <scope-name>.option.ts
└── <scope-name>.key.ts
```

- `.api.ts`: API definitions.
- `.option.ts`: API query and mutation options.
- `.key.ts`: Query key definitions.

### Actions

```text
actions/
└── <scope-name>.action.ts
```

Contains server actions.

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
product-details/
shopping-cart/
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
- Preserve Next.js reserved file and directory conventions.
- When a new file does not fit the documented structure, explain the reason before introducing a new directory.



## 11. Next.js App Directory

The `src/app` directory is responsible for the application's routing and route rendering.

### API Routes

```text
app/
└── api/
    ├── <api-name>/
    │   └── route.ts
    │
    └── auth/
        └── [...nextauth]/
            └── route.ts
```

- Each API endpoint must have its own directory.
- Use `route.ts` for Next.js Route Handlers.
- Keep authentication handlers inside the designated auth API route.

### Route Segments

Each route must have its own directory.

```text
app/
└── <route-name>/
    ├── forbidden.tsx
    ├── unauthorized.tsx
    ├── not-found.tsx
    ├── error.tsx
    ├── loading.tsx
    ├── layout.tsx
    └── page.tsx
```

Optional files must only be created when needed.

### Nested Routes

```text
app/
└── <route-name>/
    ├── page.tsx
    └── <nested-route>/
        └── page.tsx
```

Nested routes must follow the Next.js App Router directory structure.

### Root App Files

```text
app/
├── layout.tsx
├── page.tsx
├── error.tsx
├── loading.tsx
├── global-error.tsx
├── not-found.tsx
├── unauthorized.tsx
└── forbidden.tsx
```

### File Responsibilities

- `layout.tsx`: Persistent UI shared across route segments.
- `page.tsx`: Required to render a route's content.
- `error.tsx`: Handles unexpected errors within its route segment.
- `loading.tsx`: Displays loading UI while a route segment loads.
- `global-error.tsx`: Handles errors at the root application level.
- `not-found.tsx`: Displays a not-found page.
- `unauthorized.tsx`: Displays authentication-related access errors.
- `forbidden.tsx`: Displays authorization-related access errors.

### Important

- Follow Next.js App Router conventions.
- Do not create custom routing systems inside `app`.
- Keep API handlers inside `app/api`.
- Use the appropriate special files for their intended purposes.
- Do not create optional route files unless required.




## Type Definitions Rules

- Always separate type definitions from implementation code.
- Store type definitions in dedicated `.d.ts` files inside the appropriate `types/` directory.
- Never define reusable interfaces or types directly inside components, hooks, services, or actions.
- Import types from their dedicated type files wherever they are needed.
- Use descriptive file names based on the related feature or domain.
- Keep types grouped by responsibility and avoid creating one large types file.

### Example

Correct:

```text
features/
└── products/
    ├── components/
    │   └── product-card.tsx
    └── lib/
        └── types/
            └── product.d.ts
```

```ts
// product.d.ts
export interface IProduct {
  id: string;
  name: string;
  price: number;
}
```

```tsx
// product-card.tsx
import type { IProduct } from "../lib/types/product";

interface ProductCardProps {
  product: IProduct;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return <div>{product.name}</div>;
}
```

Incorrect:

```tsx
// Defining reusable domain types inside implementation files
export interface IProduct {
  id: string;
  name: string;
  price: number;
}
```

### Important

- Use `import type` when importing types only.
- Keep implementation logic out of `.d.ts` files.
- Do not duplicate type definitions across different files.
- Feature-specific types belong in `features/<feature-name>/lib/types/`.
- Globally shared types belong in `shared/lib/types/`.
