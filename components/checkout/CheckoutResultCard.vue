<script setup lang="ts">
import type {LandingContent} from '#shared/content/landing'

defineProps<{
  tone: 'success' | 'error'
  content: LandingContent['checkout']['success']
}>()

defineEmits<{ open: [] }>()
</script>

<template>
  <section class="wrap grid min-h-[70svh] place-items-center py-16">
    <div class="w-full max-w-xl text-center">
      <span
        class="mx-auto grid size-16 place-items-center rounded-full"
        :class="tone === 'success' ? 'bg-iris text-white' : 'bg-tint text-ink'"
      >
        <UIcon :name="tone === 'success' ? 'i-lucide-check' : 'i-lucide-x'" class="size-8"/>
      </span>
      <h1 class="title-lg mt-7">{{ content.title }}</h1>
      <p class="mt-4 text-xl">{{ content.subtitle }}</p>
      <p class="mx-auto mt-4 max-w-[48ch] leading-relaxed text-soft">{{ content.message }}</p>
      <div class="mt-9 flex flex-col gap-3">
        <button type="button" class="btn btn-iris" @click="$emit('open')">{{ content.primaryCtaLabel }}</button>
        <NuxtLink to="/" class="btn btn-outline">{{ content.secondaryCtaLabel }}</NuxtLink>
      </div>
      <p class="mt-6 text-sm text-soft">{{ content.footerNote }}</p>
    </div>
  </section>
</template>
