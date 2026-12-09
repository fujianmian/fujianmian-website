export const themeStorageKey = "fujianmian-theme";
export const systemThemeQuery = "(prefers-color-scheme: dark)";

export const themeColors = {
  dark: "#0b0d15",
  light: "#f7f5ee",
} as const;

export type Theme = keyof typeof themeColors;

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}
