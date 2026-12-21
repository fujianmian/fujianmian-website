<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from "@lucide/vue";
import { profile } from "~/data/profile";
import { studyHub } from "~/data/projects";

const title = "StudyHub | AI Learning Platform on AWS";
const description = `How ${profile.name} led a four-person hackathon team and built StudyHub’s backend with AWS, including a fallback for failed AI summaries.`;

useSeoMeta({
  title,
  description,
  ogTitle: `${title} · ${profile.name}`,
  ogDescription: description,
});
</script>

<template>
  <ProjectCaseStudy :project="studyHub" title="StudyHub — an AI learning platform on AWS" class="backend-project-page">
    <section>
      <h2>What I built</h2>
      <p>I led the team and took primary responsibility for the backend architecture. I integrated Amazon Cognito for sign-in, S3 for file storage and Amazon RDS for application data. I also developed and debugged the learning assistant.</p>
      <TechList :items="studyHub.tech" />
    </section>

    <section>
      <h2>What happens if an AI summary fails?</h2>
      <p>The summary endpoint first sends the study text to Amazon Nova Pro through Amazon Bedrock. If that request fails, the application selects sentences from the original text. For longer passages, it uses the opening sentence, a sentence from the middle and the conclusion.</p>
      <p>The fallback keeps a summary available, but it can miss context. The saved activity metadata records whether Nova Pro or the algorithm produced the result.</p>
      <a class="text-link" href="https://github.com/fujianmian/TrialGreatHack/blob/main/src/app/api/summarize/route.ts">
        View the summary fallback code <ArrowUpRight :size="16" aria-hidden="true" />
      </a>
    </section>

    <section>
      <h2>Hackathon result</h2>
      <p>Our team reached the final round of the Great Malaysia AI Hackathon 2025.</p>
      <NuxtLink class="text-link" to="/timeline#great-ai-hackathon-2025">
        See the Great AI Hackathon milestone <ArrowRight :size="16" aria-hidden="true" />
      </NuxtLink>
    </section>
  </ProjectCaseStudy>
</template>
