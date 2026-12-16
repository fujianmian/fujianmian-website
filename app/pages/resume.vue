<script setup lang="ts">
import { ArrowUpRight, Download, Printer } from "@lucide/vue";
import { profile } from "~/data/profile";
import { currentPosition, resume } from "~/data/resume";
import { replayTargetHighlight } from "~/utils/replayTargetHighlight";
import { siteUrl } from "#shared/site";

const description = `Résumé of ${profile.name}. ${profile.introduction}`;
useSeoMeta({
  title: "Résumé",
  description,
  ogTitle: `Résumé · ${profile.name}`,
  ogDescription: description,
});

const resumeSections = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "selected-projects", label: "Selected projects" },
  { id: "achievements", label: "Achievements" },
  { id: "languages", label: "Languages" },
];

function printResume() {
  window.print();
}
</script>

<template>
  <div class="container page-shell resume-page">
    <header class="page-heading resume-heading">
      <div>
        <p class="eyebrow">Résumé</p>
        <h1>{{ profile.name }}</h1>
        <p class="resume-role">{{ profile.role }}</p>
        <p>{{ profile.introduction }}</p>
        <div class="resume-actions">
          <a class="button button-primary" href="/documents/heng-jun-yong-resume.pdf" download="Heng Jun Yong.pdf">
            <Download :size="17" aria-hidden="true" /> Download résumé (PDF)
          </a>
          <!-- <button type="button" class="button button-secondary" @click="printResume">
            <Printer :size="17" aria-hidden="true" /> Print web résumé
          </button> -->
        </div>
        <p class="print-contact">
          <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          <span aria-hidden="true"> · </span>
          <a :href="siteUrl">fujianmian.com</a>
        </p>
      </div>
      <NuxtImg
        v-bind="profile.resumePortrait"
        class="resume-portrait"
        sizes="80px 689:160px"
        format="webp"
        decoding="async"
      />
    </header>

    <div class="resume-layout">
      <nav class="resume-index" aria-label="Résumé sections">
        <ul>
          <li v-for="section in resumeSections" :key="section.id">
            <a :href="`#${section.id}`" @click="replayTargetHighlight(section.id)">{{ section.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="resume-content">
        <section id="experience" class="resume-section" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <article :id="currentPosition.id" class="resume-entry">
            <div class="resume-entry-heading">
              <h3>{{ currentPosition.role }} <span>· {{ currentPosition.company }}</span></h3>
              <p>{{ currentPosition.dateLabel }}</p>
            </div>
          </article>
          <article v-for="entry in resume.experience" :id="entry.id" :key="entry.id" class="resume-entry">
            <div class="resume-entry-heading">
              <h3>{{ entry.role }} <span>· {{ entry.company }}</span></h3>
              <p>{{ entry.dateLabel }}</p>
            </div>
            <ul class="list-copy">
              <li v-for="highlight in entry.highlights" :key="highlight">{{ highlight }}</li>
            </ul>
            <TechList :items="entry.technologies" />
            <a class="text-link resume-extra-link" :href="entry.link">
              Internship post on LinkedIn <ArrowUpRight :size="16" aria-hidden="true" />
            </a>
          </article>
        </section>

        <section id="education" class="resume-section" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <article v-for="education in resume.education" :key="education.id" class="resume-entry">
            <div class="resume-entry-heading">
              <h3>{{ education.institution }} <span>({{ education.abbreviation }})</span></h3>
              <p>{{ education.period }}</p>
            </div>
            <p>{{ education.program }} <span aria-hidden="true">·</span> CGPA {{ education.cgpa }}</p>
          </article>
        </section>

        <section id="skills" class="resume-section" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <dl class="resume-skills">
            <div v-for="group in resume.skills" :key="group.id">
              <dt>{{ group.label }}</dt>
              <dd><TechList :items="group.items" :label="group.label" /></dd>
            </div>
          </dl>
        </section>

        <section id="selected-projects" class="resume-section" aria-labelledby="selected-projects-heading">
          <h2 id="selected-projects-heading">Selected projects</h2>
          <article v-for="project in resume.selectedProjects" :key="project.slug" class="resume-entry">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <ul class="list-copy">
              <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
            </ul>
            <div v-if="project.links?.caseStudy || project.links?.github" class="project-actions">
              <NuxtLink v-if="project.links?.caseStudy" class="text-link" :to="project.links.caseStudy">
                {{ project.title }} case study <ArrowUpRight :size="16" aria-hidden="true" />
              </NuxtLink>
              <a v-if="project.links?.github" class="text-link" :href="project.links.github" :aria-label="`${project.title} on GitHub`">
                GitHub <ArrowUpRight :size="16" aria-hidden="true" />
              </a>
            </div>
          </article>
        </section>

        <section id="achievements" class="resume-section" aria-labelledby="achievements-heading">
          <h2 id="achievements-heading">Achievements</h2>
          <article v-for="achievement in resume.achievements" :key="achievement.id" class="resume-entry">
            <h3>{{ achievement.title }}</h3>
            <p>{{ achievement.description }}</p>
          </article>
        </section>

        <section id="languages" class="resume-section" aria-labelledby="languages-heading">
          <h2 id="languages-heading">Languages</h2>
          <TechList :items="resume.languages" label="Spoken languages" />
        </section>
      </div>
    </div>
  </div>
</template>
