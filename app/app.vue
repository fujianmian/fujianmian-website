<script setup lang="ts">
import { profile } from "~/data/profile";
import { siteUrl } from "#shared/site";
import { Analytics } from '@vercel/analytics/vue';

const route = useRoute();
const homeTitle = `${profile.name} · ${profile.role}`;
const canonicalUrl = computed(() => new URL(route.path.replace(/\/$/, "") || "/", siteUrl).href);

useHead({
  titleTemplate: (title) => title ? `${title} · ${profile.name}` : homeTitle,
  link: [{ rel: "canonical", href: canonicalUrl }],
});

useSeoMeta({
  description: profile.introduction,
  ogType: "website",
  ogSiteName: profile.brand,
  ogTitle: homeTitle,
  ogDescription: profile.introduction,
  ogUrl: canonicalUrl,
  ogImage: `${siteUrl}${profile.portrait.src}`,
  ogImageAlt: profile.portrait.alt,
  twitterCard: "summary",
});
</script>

<template>
  <Analytics />
  <NuxtRouteAnnouncer />
  <a class="skip-link" href="#main-content">Skip to content</a>
  <SiteHeader />
  <main id="main-content" tabindex="-1">
    <NuxtPage />
  </main>
  <SiteFooter />
</template>
