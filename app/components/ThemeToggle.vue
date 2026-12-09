<script setup lang="ts">
import { Moon, Sun } from "@lucide/vue";
import { isTheme, systemThemeQuery, themeColors, themeFavicons, themeStorageKey, type Theme } from "#shared/theme";

const theme = ref<Theme>("dark");
let preference: Theme | undefined;
let systemScheme: MediaQueryList | undefined;

useHead(() => ({
  meta: [{ name: "theme-color", content: themeColors[theme.value] }],
  link: [{ key: "site-favicon", rel: "icon", type: "image/png", sizes: "64x64", href: themeFavicons[theme.value] }],
}));

function applyTheme(next: Theme) {
  theme.value = next;
  document.documentElement.dataset.theme = next;
}

function followSystem() {
  if (!preference && systemScheme) {
    applyTheme(systemScheme.matches ? "dark" : "light");
  }
}

function toggleTheme() {
  preference = theme.value === "dark" ? "light" : "dark";
  applyTheme(preference);
  try {
    localStorage.setItem(themeStorageKey, preference);
  } catch {
    // The theme still applies while storage is unavailable.
  }
}

onMounted(() => {
  systemScheme = window.matchMedia(systemThemeQuery);
  try {
    const saved = localStorage.getItem(themeStorageKey);
    if (isTheme(saved)) preference = saved;
  } catch {
    // Use the system preference when storage is unavailable.
  }
  if (preference) applyTheme(preference);
  else followSystem();
  systemScheme.addEventListener("change", followSystem);
});

onBeforeUnmount(() => systemScheme?.removeEventListener("change", followSystem));
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    aria-label="Dark theme"
    :aria-pressed="theme === 'dark'"
    :title="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="toggleTheme"
  >
    <Sun class="theme-sun" :size="17" aria-hidden="true" />
    <Moon class="theme-moon" :size="17" aria-hidden="true" />
  </button>
</template>
