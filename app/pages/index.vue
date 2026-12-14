<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Braces, Cloud, Code, FileText, Layers, Smartphone, Terminal } from "@lucide/vue";
import { profile } from "~/data/profile";
import { projects } from "~/data/projects";
import { resume } from "~/data/resume";
import { timeline } from "~/data/timeline";
import { siteUrl } from "#shared/site";

const introduction = "I’m a software engineering graduate from Asia Pacific University in Malaysia. I build full-stack web apps with .NET and AWS and mobile apps with Flutter.";

useHead({
  script: [{
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${siteUrl}/`,
      mainEntity: {
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.role,
        image: `${siteUrl}${profile.portrait.src}`,
        sameAs: profile.socials.filter(({ id }) => id === "github" || id === "linkedin").map(({ href }) => href),
      },
    }),
  }],
});

const nameParts = profile.name.split(" ");
const nameFirstLine = nameParts.slice(0, -1).join(" ");
const nameLastWord = nameParts.at(-1);
const featuredProjects = projects.filter(({ slug }) => slug === "studyhub" || slug === "easeprop").reverse();
const internship = resume.experience[0]!;
const recentMilestones = [...timeline].reverse().slice(0, 3);
const coreStack = [
  { technology: ".NET", area: "Backend", icon: Code },
  { technology: "TypeScript", area: "Language", icon: Braces },
  { technology: "Next.js", area: "Web", icon: Layers },
  { technology: "AWS", area: "Cloud", icon: Cloud },
  { technology: "Flutter", area: "Mobile", icon: Smartphone },
];
</script>

<template>
  <section class="hero-section" aria-labelledby="home-title">
    <div class="container home-hero">
      <div class="hero-copy">
        <p class="eyebrow hero-role">{{ profile.role }}</p>
        <h1 id="home-title">{{ nameFirstLine }} <span class="hero-last-word">{{ nameLastWord }}<span aria-hidden="true">.</span></span></h1>
        <p class="hero-introduction">{{ introduction }}</p>
        <div class="hero-actions">
          <NuxtLink class="button button-primary" to="/projects">
            View projects <ArrowRight :size="18" aria-hidden="true" />
          </NuxtLink>
          <NuxtLink class="button button-secondary" to="/resume">
            <FileText :size="16" aria-hidden="true" /> View résumé
          </NuxtLink>
        </div>
      </div>

      <div class="developer-panel">
        <div class="developer-panel-bar">
          <h2><Terminal :size="16" aria-hidden="true" /> Engineering profile</h2>
          <span class="panel-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        </div>
        <div class="developer-panel-body">
          <img v-bind="profile.portrait" fetchpriority="high" decoding="async">
          <dl class="profile-facts">
            <div><dt>Backend</dt><dd>C# / ASP.NET</dd></div>
            <div><dt>Cloud</dt><dd>AWS</dd></div>
            <div><dt>Observability</dt><dd>X-Ray / CloudWatch</dd></div>
            <div><dt>Testing</dt><dd>Playwright</dd></div>
          </dl>
        </div>
        <NuxtLink class="developer-panel-link" to="/resume#experience">
          <span><span class="panel-link-marker" aria-hidden="true"></span> Software engineering at {{ internship.company }}</span>
          <ArrowUpRight :size="16" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </section>

  <section class="expertise-band" aria-labelledby="core-stack-title">
    <div class="container expertise-inner">
      <h2 id="core-stack-title">Core stack</h2>
      <ul>
        <li v-for="{ technology, area, icon } in coreStack" :key="technology">
          <component :is="icon" :size="19" aria-hidden="true" />
          <span><strong>{{ technology }}</strong><small>{{ area }}</small></span>
        </li>
      </ul>
    </div>
  </section>

  <section class="container home-section" aria-labelledby="selected-work">
    <div class="section-heading">
      <h2 id="selected-work">Selected work</h2>
      <NuxtLink class="text-link" to="/projects">
        All projects <ArrowRight :size="18" aria-hidden="true" />
      </NuxtLink>
    </div>
    <div class="project-grid">
      <ProjectCard v-for="project in featuredProjects" :key="project.slug" :project="project" summary />
    </div>
  </section>

  <section class="experience-band" aria-labelledby="experience-title">
    <div class="container experience-feature">
      <figure>
        <img :src="internship.image.src" :alt="internship.image.alt" width="1280" height="960" loading="lazy" decoding="async">
      </figure>
      <div>
        <p class="eyebrow">Experience</p>
        <h2 id="experience-title">{{ internship.company }}</h2>
        <p class="experience-role">{{ internship.role }} <span>· {{ internship.dateLabel }}</span></p>
        <p>Developed .NET features, supported testing and releases, and implemented AWS X-Ray tracing with CloudWatch.</p>
        <TechList :items="internship.technologies" />
        <NuxtLink class="text-link" to="/resume#experience">
          Internship details <ArrowUpRight :size="17" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </section>

  <div class="container home-section about-milestones">
    <section aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <p v-for="paragraph in profile.about" :key="paragraph">{{ paragraph }}</p>
      <h3>Interests</h3>
      <TechList :items="profile.interests" label="Interests" />
    </section>
    <section aria-labelledby="milestones-title">
      <h2 id="milestones-title">Recent milestones</h2>
      <ul class="milestone-list">
        <li v-for="entry in recentMilestones" :key="entry.id">
          <NuxtLink :to="{ path: '/timeline', hash: `#${entry.id}` }">
            <span><time :datetime="entry.date">{{ entry.dateLabel }}</time>{{ entry.title }}</span>
            <ArrowUpRight :size="18" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink class="text-link" to="/timeline">
        View full timeline <ArrowRight :size="17" aria-hidden="true" />
      </NuxtLink>
    </section>
  </div>
</template>
