<script setup lang="ts">
defineProps<{ items: string[]; label?: string }>();
</script>

<template>
  <ul class="tech-list" :aria-label="label ?? 'Technologies'">
    <li v-for="item in items" :key="item">{{ item }}</li>
  </ul>
</template>
