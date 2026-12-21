<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import { profile } from "~/data/profile";
import { skill3 } from "~/data/projects";
import { studyHubCaseStudyPath } from "#shared/site";

const title = `${skill3.title} at DevMatch 2024`;
const description = `How ${profile.name} helped build ${skill3.title}, a Next.js prototype for discovering events, tracking skills, and viewing MasChain certificates.`;

useSeoMeta({
  title,
  description,
  ogTitle: `${title} · ${profile.name}`,
  ogDescription: description,
});
</script>

<template>
  <ProjectCaseStudy :project="skill3" :title="skill3.title">
    <section>
      <h2>Connecting events to a skills portfolio</h2>
      <p>We wanted learners to find events, track their skills, and keep proof of participation in one place. Skill³ gave them a dashboard to see progress and recent achievements, plus a wallet-based view for retrieving certificates.</p>
    </section>

    <section>
      <h2>My front-end contribution</h2>
      <p>I turned Figma designs into responsive Next.js screens using TypeScript and Tailwind CSS. I built reusable sidebar components and worked on the dashboard’s progress bars, radar chart, and recent achievements table. I also contributed to the event browsing and certificate verification screens.</p>
      <TechList :items="skill3.tech" />
    </section>

    <section>
      <h2>What the prototype demonstrated</h2>
      <p>The wallet view used a wallet address to retrieve certificates from the MasChain testnet. The project proposed AI-assisted event discovery, and the demo illustrated the idea by using a saved interest to select a preset list of events. A separate form showed where a user would submit a certificate URL for verification.</p>
      <p>Our team earned a third-place award at DevMatch 2024.</p>
      <NuxtLink class="text-link" to="/timeline#devmatch-hackathon-2024">
        See the DevMatch milestone <ArrowRight :size="16" aria-hidden="true" />
      </NuxtLink>
      <p>For my backend work, see <NuxtLink :to="studyHubCaseStudyPath">how I built StudyHub’s learning assistant</NuxtLink>.</p>
    </section>
  </ProjectCaseStudy>
</template>
