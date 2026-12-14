<script setup lang="ts">
import { ArrowRight, ArrowUpRight, BellOff, Cloud, Code, Database, GitBranch, MapPin, Play } from "@lucide/vue";
import type { Project } from "~/data/types";

defineProps<{ project: Project; summary?: boolean }>();

const coverIcons = {
  quietly: BellOff,
  "google-workspace-attendance": MapPin,
} as const;
</script>

<template>
  <article :id="summary ? undefined : project.slug" class="project-card">
    <div v-if="project.image" class="project-cover">
      <img v-bind="project.image" loading="lazy" decoding="async">
    </div>
    <div v-else class="project-cover project-cover-text" :data-project="project.slug">
      <div v-if="project.slug === 'easeprop'" class="architecture">
        <span><Code :size="22" aria-hidden="true" /> ASP.NET</span>
        <i aria-hidden="true"></i>
        <span><Cloud :size="22" aria-hidden="true" /> AWS</span>
        <i aria-hidden="true"></i>
        <span><Database :size="22" aria-hidden="true" /> RDS</span>
      </div>
      <div v-else class="cover-label">
        <component :is="coverIcons[project.slug as keyof typeof coverIcons] ?? Code" :size="34" aria-hidden="true" />
        <span>{{ project.visualLabel }}</span>
      </div>
      <span class="light-cover-label">{{ project.visualLabel }}</span>
    </div>

    <div class="project-content">
      <p class="eyebrow">{{ project.eyebrow }}</p>
      <h3>{{ project.title }}</h3>
      <p class="project-description">{{ project.description }}</p>
      <ul v-if="!summary" class="list-copy">
        <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
      </ul>
      <TechList :items="summary ? project.featuredTech : project.tech" />
      <div v-if="summary || project.links" class="project-actions">
        <NuxtLink
          v-if="summary"
          class="text-link"
          :to="{ path: '/projects', hash: `#${project.slug}` }"
          :aria-label="`Read about ${project.title}`"
        >
          Project details <ArrowRight :size="16" aria-hidden="true" />
        </NuxtLink>
        <template v-else>
          <NuxtLink v-if="project.links?.caseStudy" class="text-link" :to="project.links.caseStudy">
            {{ project.title }} case study <ArrowRight :size="16" aria-hidden="true" />
          </NuxtLink>
          <a
            v-if="project.links?.github"
            class="text-link"
            :href="project.links.github"
            :aria-label="`${project.title} on GitHub`"
          >
            <GitBranch :size="16" aria-hidden="true" /> GitHub <ArrowUpRight :size="14" aria-hidden="true" />
          </a>
          <a v-if="project.links?.demoVideo" class="text-link" :href="project.links.demoVideo">
            <Play :size="14" aria-hidden="true" /> Demo video
          </a>
        </template>
      </div>
    </div>
  </article>
</template>
