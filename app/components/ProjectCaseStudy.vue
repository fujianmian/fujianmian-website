<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Play } from "@lucide/vue";
import type { Project } from "~/data/types";

defineProps<{ project: Project; title: string; eyebrow?: string }>();
</script>

<template>
  <article class="container page-shell">
    <header class="page-heading">
      <p class="eyebrow">{{ eyebrow ?? project.eyebrow }}</p>
      <h1>{{ title }}</h1>
      <p>{{ project.description }}</p>
      <div class="project-actions">
        <a v-if="project.links?.github" class="text-link" :href="project.links.github">
          {{ project.title }} source code <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
        <a v-if="project.links?.demoVideo" class="text-link" :href="project.links.demoVideo">
          <Play :size="14" aria-hidden="true" /> Watch the {{ project.title }} demo
        </a>
        <NuxtLink class="text-link" :to="{ path: '/projects', hash: `#${project.slug}` }">
          All software development projects <ArrowRight :size="16" aria-hidden="true" />
        </NuxtLink>
      </div>
    </header>

    <NuxtImg
      v-if="project.image"
      v-bind="project.image"
      class="case-study-image"
      sizes="388px 420:656px 689:864px"
      format="webp"
      decoding="async"
    />

    <div class="case-study-copy">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.case-study-image {
  width: 100%;
  max-width: 54rem;
  margin-bottom: clamp(1.5rem, 3vw, 2.2rem);
  border: 1px solid var(--line);
  border-radius: .56rem;
}

.case-study-copy {
  display: grid;
  max-width: 68ch;
  gap: 1.7rem;
}

.case-study-copy :slotted(section) h2 { font-size: clamp(1.5rem, 3vw, 2.3rem); }
.case-study-copy :slotted(section) p { margin-top: .55rem; color: var(--muted); }
.case-study-copy :slotted(section) :is(.tech-list, .text-link) { margin-top: .75rem; }
</style>
