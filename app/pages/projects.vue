<script setup lang="ts">
import { projects } from "~/data/projects";
import { replayTargetHighlight } from "~/utils/replayTargetHighlight";

const description = "Web, cloud, and mobile projects by Heng Jun Yong.";
useSeoMeta({
  title: "Projects",
  description,
  ogTitle: "Projects · Heng Jun Yong",
  ogDescription: description,
});
</script>

<template>
  <div class="container page-shell">
    <header class="page-heading">
      <h1>Projects</h1>
      <p>Full-stack applications, cloud integrations, and mobile development.</p>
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
