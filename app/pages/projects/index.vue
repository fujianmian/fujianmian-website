<script setup lang="ts">
import { projects } from "~/data/projects";
import { profile } from "~/data/profile";
import { replayTargetHighlight } from "~/utils/replayTargetHighlight";

const title = "Software Development Projects";
const description = `Explore ${profile.name}’s software development projects, from ASP.NET and AWS web applications to Flutter apps and a hackathon AI learning platform.`;
useSeoMeta({
  title,
  description,
  ogTitle: `${title} · ${profile.name}`,
  ogDescription: description,
});
</script>

<template>
  <div class="container page-shell">
    <header class="page-heading">
      <h1>Software development projects</h1>
      <p>Full-stack web apps built with ASP.NET and AWS, Android development with Flutter, and hackathon projects.</p>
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
