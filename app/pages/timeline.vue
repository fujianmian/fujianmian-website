<script setup lang="ts">
import { ArrowUpRight, Image } from "@lucide/vue";
import { timeline } from "~/data/timeline";

const description = "Milestones from Heng Jun Yong’s work, hackathons, and developer events.";
useSeoMeta({
  title: "Timeline",
  description,
  ogTitle: "Timeline · Heng Jun Yong",
  ogDescription: description,
});

const newestFirst = [...timeline].reverse();
const years = [...new Set(newestFirst.map((entry) => entry.year))];
const entriesByYear = years.map((year) => ({
  year,
  entries: newestFirst.filter((entry) => entry.year === year),
}));
</script>

<template>
  <div class="container page-shell">
    <header class="page-heading">
      <h1>Timeline</h1>
      <p>Milestones from my work, hackathons, and developer events.</p>
    </header>

    <nav class="page-index" aria-label="Jump to a year">
      <ul>
        <li v-for="year in years" :key="year"><a :href="`#year-${year}`">{{ year }}</a></li>
      </ul>
    </nav>

    <section v-for="{ year, entries } in entriesByYear" :key="year" class="timeline-year" :aria-labelledby="`year-${year}`">
      <h2 :id="`year-${year}`">{{ year }}</h2>
      <ol class="timeline-events">
        <li v-for="entry in entries" :key="entry.id" :id="entry.id" class="timeline-entry">
          <article>
            <div class="timeline-copy">
              <p class="eyebrow">{{ entry.kind }} <span aria-hidden="true">·</span> <time :datetime="entry.date">{{ entry.dateLabel }}</time></p>
              <h3>{{ entry.title }}</h3>
              <p class="timeline-organization">{{ entry.organization }}</p>
              <p v-if="entry.description">{{ entry.description }}</p>
              <TechList v-if="entry.technologies" :items="entry.technologies" />
              <div v-if="entry.project || entry.additionalPhoto || entry.experience" class="timeline-actions">
                <NuxtLink
                  v-if="entry.project"
                  :to="entry.project.links?.caseStudy ?? { path: '/projects', hash: `#${entry.project.slug}` }"
                  class="text-link"
                >
                  {{ entry.project.title }} {{ entry.project.links?.caseStudy ? 'case study' : 'project details' }}
                  <ArrowUpRight :size="16" aria-hidden="true" />
                </NuxtLink>
                <NuxtLink v-if="entry.experience" :to="`/resume#${entry.experience.id}`" class="text-link">
                  {{ entry.experience.label }} <ArrowUpRight :size="16" aria-hidden="true" />
                </NuxtLink>
                <a v-if="entry.additionalPhoto" :href="entry.additionalPhoto" class="text-link">
                  <Image :size="16" aria-hidden="true" /> Additional event photo
                </a>
              </div>
            </div>
            <NuxtImg
              v-if="entry.image"
              v-bind="entry.image"
              sizes="340px 420:400px 912:320px"
              format="webp"
              loading="lazy"
              decoding="async"
            />
          </article>
        </li>
      </ol>
    </section>
  </div>
</template>
