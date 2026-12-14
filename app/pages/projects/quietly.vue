<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import { profile } from "~/data/profile";
import { quietly } from "~/data/projects";

const title = "Quietly, a Flutter Do Not Disturb app";
const description = `See how ${profile.name} built Quietly with Flutter and Kotlin to automate Android Do Not Disturb using schedules, geofences, and calendar events.`;

useSeoMeta({
  title,
  description,
  ogTitle: `${title} · ${profile.name}`,
  ogDescription: description,
});
</script>

<template>
  <ProjectCaseStudy :project="quietly" :title="title" :eyebrow="`${quietly.eyebrow} · Asia Pacific University, Malaysia`">
    <section>
      <h2>When should the phone go quiet?</h2>
      <p>A fixed schedule works for a regular class or meeting, but a calendar event can move and some places call for quiet regardless of the time. I built Quietly so users could choose the conditions that should trigger Do Not Disturb and decide which notifications could still get through.</p>
    </section>

    <section>
      <h2>How Flutter and Android work together</h2>
      <p>I built the rule editor in Flutter and used a platform channel to connect it to a native Kotlin service. The service evaluates conditions such as time windows, geofences, activity, and calendar events. When rules overlap, their priorities determine which one applies.</p>
      <p>I also added exceptions for notifications from selected apps and notifications that match a user-defined emergency keyword. This lets users keep routine alerts quiet while making room for alerts they consider urgent.</p>
      <TechList :items="quietly.tech" />
    </section>

    <section>
      <h2>Final Year Project Showcase</h2>
      <p>Quietly placed first runner-up at Asia Pacific University’s Final Year Project Showcase, which featured more than 100 Software Engineering students.</p>
      <NuxtLink class="text-link" to="/timeline#final-year-project-showcase-2026">
        See the showcase milestone <ArrowRight :size="16" aria-hidden="true" />
      </NuxtLink>
    </section>
  </ProjectCaseStudy>
</template>
