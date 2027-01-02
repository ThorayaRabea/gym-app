# Project Rules

This is a gym app (Next.js 16 App Router, Tailwind v4, next-intl, NextAuth v4, React Query, React Hook Form + Zod). Its coding rules live in `.agents/rules/` and are the source of truth. Before writing or changing code, open the rule files that match the task. Several can apply to one task.

## Rule files

| When you are working on                                                            | Read                   |
| ---------------------------------------------------------------------------------- | ---------------------- |
| Any code change                                                                    | `clean-code.md`        |
| Where a file or folder goes, file and folder naming                                | `folder-structure.md`  |
| Components, skeletons, loading/error/empty states, dialogs, refs                   | `components.md`        |
| Pages, layouts, routing, server vs client components, metadata, URL search, images | `nextjs.md`            |
| Calling the backend (`apiFetch`, `*.api.ts`, `ApiError`, client `*-query.ts`)      | `api-fetch.md`         |
| Mutations, Server Actions, React Query, query keys                                 | `mutation.md`          |
| Forms, Zod schemas, React Hook Form                                                | `forms.md`             |
| Translations, locale-aware navigation, RTL, number/date formatting, proxy          | `i18n.md`              |
| Login, session, route protection                                                   | `auth.md`              |
| Responsive layout, breakpoints, navigation, adapting Figma screens                 | `responsive-layout.md` |

## How to work

- Inspect the existing code first and match its patterns. Do not introduce new architecture or dependencies without a clear reason.
- Do not modify unrelated files.
- Some existing files under `src/` (for example `src/components`, `src/lib`) predate these rules. Follow the rules for new code, and do not refactor unrelated files.
- If two rules seem to conflict, or a rule does not cover the situation, ask instead of guessing.
- Before finishing: check TypeScript errors, run the available lint scripts, and give a short summary of what changed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
