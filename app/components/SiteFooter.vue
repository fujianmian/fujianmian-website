<script setup lang="ts">
import { ArrowUpRight, Mail } from "@lucide/vue";
import { profile } from "~/data/profile";
</script>

<template>
  <footer id="contact" class="site-footer">
    <div class="container footer-inner">
      <div>
        <h2>Get in touch</h2>
        <a class="footer-email" :href="`mailto:${profile.email}`">
          <Mail :size="17" aria-hidden="true" /> {{ profile.email }} <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
      </div>
      <div class="footer-links">
        <p>{{ profile.name }} <span aria-hidden="true">·</span> {{ profile.role }}</p>
        <ContactLinks />
      </div>
    </div>
  </footer>
</template>
