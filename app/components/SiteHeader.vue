<script setup lang="ts">
import { ArrowUpRight, Terminal } from "@lucide/vue";
import { profile } from "~/data/profile";
import { navigation } from "#shared/site";
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink class="brand" to="/" :aria-label="`${profile.brand} home`">
        <span class="brand-mark" aria-hidden="true">
          <Terminal class="brand-terminal" :size="17" :stroke-width="2" />
          <span class="brand-initials">fj.</span>
        </span>
        <span>{{ profile.brand }}</span>
      </NuxtLink>

      <nav class="primary-nav" aria-label="Primary navigation">
        <NuxtLink v-for="item in navigation" :key="item.path" :to="item.path">{{ item.label }}</NuxtLink>
      </nav>

      <div class="header-actions">
        <ThemeToggle />
        <a class="header-contact" href="#contact">
          Contact <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
      </div>
    </div>
  </header>
</template>
