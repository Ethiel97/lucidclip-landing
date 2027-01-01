<script setup lang="ts">
defineProps<{ title: string, subtitle?: string }>()
</script>

<template>
  <div>
    <h2 class="title-lg max-w-[24ch]">{{ title }}</h2>
    <p v-if="subtitle" class="mt-4 max-w-[58ch] text-lg leading-relaxed text-soft">{{ subtitle }}</p>
  </div>
</template>
