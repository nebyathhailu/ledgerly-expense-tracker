import { cookies } from "next/headers";
import { DEFAULT_THEME, THEME_COOKIE, THEMES } from "@/lib/constants";
import type { ThemeId } from "@/lib/types";

export function isValidTheme(value: string | undefined | null): value is ThemeId {
  return !!value && THEMES.some((t) => t.id === value);
}

/** Server-only: read the active theme from the request cookie (SSR, no flash). */
export async function getServerTheme(): Promise<ThemeId> {
  const cookieStore = await cookies();
  const value = cookieStore.get(THEME_COOKIE)?.value;
  return isValidTheme(value) ? value : DEFAULT_THEME;
}
