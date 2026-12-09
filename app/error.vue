<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import type { NuxtError } from "nuxt/app";

defineProps<{ error: NuxtError }>();
useSeoMeta({ title: "Page unavailable", robots: "noindex" });
</script>

<template>
  <SiteHeader />
  <main class="container page-shell">
    <div class="page-heading">
      <h1>{{ error.statusCode === 404 ? "Page not found" : "Page unavailable" }}</h1>
      <p>{{ error.statusCode === 404 ? "The page may have moved or the address may have changed." : "Please try loading the page again." }}</p>
    </div>
    <a href="/" class="button button-primary">Back to home <ArrowRight :size="17" aria-hidden="true" /></a>
  </main>
  <SiteFooter />
</template>
