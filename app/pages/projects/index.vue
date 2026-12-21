<script setup lang="ts">
import { projects } from "~/data/projects";
import { profile } from "~/data/profile";
import { replayTargetHighlight } from "~/utils/replayTargetHighlight";

const title = "Backend Developer Portfolio | ASP.NET Core & AWS";
const description = `Explore ${profile.name}’s backend projects, including an ASP.NET Core property management system and an AI learning platform built with AWS.`;
useSeoMeta({
  title,
  description,
  ogTitle: `${title} · ${profile.name}`,
  ogDescription: description,
});
</script>

<template>
  <div class="container page-shell backend-project-page">
    <header class="page-heading">
      <h1>Backend development and cloud projects</h1>
      <p>These are my university and hackathon projects. Start with PropEase to see how a payment reaches the database, or explore StudyHub to see how the app handles a failed AI request.</p>
    </header>

    <nav class="page-index" aria-label="Jump to a project">
      <ul>
        <li v-for="project in projects" :key="project.slug">
          <a :href="`#${project.slug}`" @click="replayTargetHighlight(project.slug)">{{ project.title }}</a>
        </li>
      </ul>
    </nav>

    <section class="project-grid" aria-labelledby="all-projects">
      <h2 id="all-projects" class="sr-only">All projects</h2>
      <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
    </section>
  </div>
</template>
