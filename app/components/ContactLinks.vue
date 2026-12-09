<script setup lang="ts">
import { ArrowUpRight } from "@lucide/vue";
import { profile } from "~/data/profile";
</script>

<template>
  <ul class="contact-links" aria-label="Contact and social links">
    <li v-for="social in profile.socials" :key="social.id">
      <a :href="social.href">
        {{ social.id === "email" ? "Email" : social.label }}
        <ArrowUpRight :size="14" aria-hidden="true" />
      </a>
    </li>
  </ul>
</template>
