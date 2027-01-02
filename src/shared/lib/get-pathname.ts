import { routing } from "@/i18n/routing";

const localePattern = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);

/**
 * Strips a leading locale segment (e.g. `/en`, `/ar`) from a pathname,
 * returning `/` for empty or locale-root paths.
 */
export const getPathName = (path: string): string => {
  if (!path || path === "/") return "/";

  const normalized = path.replace(localePattern, "");
  return normalized === "" ? "/" : normalized;
};
