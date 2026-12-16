<script setup lang="ts">
import { profile } from "~/data/profile";
import { siteUrl } from "#shared/site";
// import Clarity from '@microsoft/clarity';

const route = useRoute();
// const projectId = "zqo0gqdq49";
const homeTitle = `${profile.name} | Software Developer Portfolio · Malaysia`;
const homeDescription = `${profile.name} is a backend developer based in Selangor, Malaysia, specialising in C#, ASP.NET and AWS. Explore his cloud projects, REST APIs and Flutter apps.`;
const canonicalUrl = computed(() => new URL(route.path.replace(/\/$/, "") || "/", siteUrl).href);

// onMounted(() => {
//   Clarity.init(projectId);
// });

useHead({
  titleTemplate: (title) => title ? `${title} · ${profile.name}` : homeTitle,
  link: [{ rel: "canonical", href: canonicalUrl }],
});

useSeoMeta({
  description: homeDescription,
  ogType: "website",
  ogSiteName: profile.brand,
  ogTitle: homeTitle,
  ogDescription: homeDescription,
  ogUrl: canonicalUrl,
  ogImage: `${siteUrl}${profile.portrait.src}`,
  ogImageAlt: profile.portrait.alt,
  twitterCard: "summary",
});
</script>

<template>
  <NuxtRouteAnnouncer />
  <a class="skip-link" href="#main-content">Skip to content</a>
  <SiteHeader />
  <main id="main-content" tabindex="-1">
    <NuxtPage />
  </main>
  <SiteFooter />
</template>
