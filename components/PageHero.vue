<script setup lang="ts">
defineProps<{ title: string, subtitle?: string }>()
</script>

<template>
  <section class="bg-night pb-16 pt-12 text-white sm:pb-20 sm:pt-20">
    <div class="wrap">
      <h1 class="title-xl max-w-[18ch]">{{ title }}</h1>
      <p v-if="subtitle" class="mt-6 max-w-[56ch] text-lg leading-relaxed text-mist">{{ subtitle }}</p>
      <slot/>
    </div>
  </section>
</template>
