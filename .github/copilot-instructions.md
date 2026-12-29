
# Project AI Instructions

## 1. General Guidelines

- Follow the project architecture and conventions defined in this repository.
- Always inspect the existing code before implementing changes.
- Follow the established folder structure.
- Write clean, readable, maintainable, and reusable code.
- Avoid unnecessary abstractions and duplicated code.
- Do not introduce new dependencies without a valid reason.
- Do not create new architectural patterns without explicit justification.
- Do not modify unrelated files.
- Prefer existing utilities and shared components over creating duplicates.

## 2. Architecture

- Follow the feature-based architecture defined in the project.
- Separate feature-specific code from globally shared code.
- Keep business logic separate from presentation components.
- Place globally reusable code inside the `shared` directory.
- Place feature-specific code inside its corresponding `features` directory.
- Follow the Next.js App Router conventions for routing.

## 3. Naming Conventions

- All directory and folder names must use `kebab-case`.
- Follow the file naming patterns defined in the project architecture.
- Use descriptive and meaningful names.
- Preserve Next.js reserved file names such as `page.tsx`, `layout.tsx`, and `route.ts`.
- Do not introduce alternative naming conventions.

## 4. Code Quality

- Use TypeScript for application code.
- Avoid using `any` unless absolutely necessary.
- Define appropriate types for function parameters and return values.
- Prefer small, focused components and functions.
- Avoid unnecessary code duplication.
- Handle errors explicitly.

## 5. Component Guidelines

- Use functional React components.
- Keep components focused on a single responsibility.
- Reuse existing components whenever possible.
- Avoid unnecessary Client Components.
- Add `"use client"` only when client-side functionality is required.

## 6. Folder Structure

- Follow the folder structure documented in `.github/instructions/folder-structure.instructions.md`.
- Place files in their designated directories.
- Do not create arbitrary folders.
- Keep feature-specific files inside their respective feature directories.
- Keep globally reusable files inside `shared`.

## 7. Next.js Guidelines

- Follow Next.js App Router conventions.
- Use the appropriate special files for routes, layouts, loading states, and error handling.
- Keep API Route Handlers inside the `app/api` directory.
- Do not use Pages Router conventions.

## 8. Before Completing Any Task

- Review all modified files.
- Verify that the implementation follows the project architecture.
- Check for TypeScript errors.
- Run the available lint and validation scripts.
- Fix issues introduced by the implementation.
- Provide a concise summary of the changes made.

## 9. Styling Guidelines

- Use Tailwind CSS for styling.
- Prefer existing design tokens and semantic color variables.
- Avoid creating unnecessary CSS files.
- Do not hardcode colors when project tokens are available.
- Ensure responsive design across supported screen sizes.
- Maintain consistency with the existing UI.

## 10. State Management

- Follow the existing state management strategy.
- Use React Query for server state when applicable.
- Use React state for local UI state.
- Avoid duplicating server state in local state.
- Keep state as close as possible to where it is used.

## 11. API & Data Fetching

- Follow the existing API service architecture.
- Reuse existing API utilities.
- Do not hardcode API URLs.
- Keep server-only logic on the server.
- Handle loading, success, and error states.
- Validate API responses using appropriate types.

## 12. Git Guidelines

- Follow the existing branch naming conventions.
- Use conventional commit messages.
- Do not commit unrelated changes.
- Do not modify Git history without explicit permission.
- Do not push changes unless explicitly requested.