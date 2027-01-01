<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {platforms, requirements} = landingContent.download

const {release} = defineProps<{ release: { version: string, pubDate: string } | null }>()

const macFootnote = computed(() => {
  if (!release?.version) return 'Latest version'
  const date = new Date(release.pubDate)
  if (Number.isNaN(date.getTime())) return `Version ${release.version}`
  // Fixed language and time zone: the server and the browser must write the same date.
  const day = date.toLocaleDateString('en-US', {dateStyle: 'long', timeZone: 'UTC'})
  return `Version ${release.version}. Released on ${day}`
})
const footnoteOf = (id: string, footnote?: string) => id === 'macos' ? macFootnote.value : footnote
const icons = {macos: 'i-simple-icons-apple', windows: 'i-lucide-monitor'}
</script>

<template>
  <section class="wrap py-16 sm:py-24" aria-label="Platforms">
    <div class="grid overflow-hidden rounded-3xl border border-line max-md:divide-y md:grid-cols-2 md:divide-x divide-line">
      <article v-for="platform in platforms.items" :key="platform.id" class="flex flex-col p-5 sm:p-10">
        <UIcon :name="icons[platform.id]" class="size-9"/>
        <h2 class="mt-5 text-3xl font-bold tracking-tight">{{ platform.title }}</h2>
        <p class="mt-1 text-soft">{{ platform.subtitle }}</p>
        <ul class="mt-6 space-y-3">
          <li v-for="bullet in platform.bullets" :key="bullet" class="flex gap-3">
            <UIcon name="i-lucide-check" class="mt-1 size-4.5 shrink-0 text-iris"/>
            {{ bullet }}
          </li>
        </ul>
        <div class="mt-auto pt-8">
          <a :href="platform.cta.href" class="btn btn-iris w-full sm:w-auto" target="_blank" rel="noopener">
            <UIcon name="i-lucide-download" class="size-5"/>
            {{ platform.cta.label }}
          </a>
          <p class="mt-3 text-soft">{{ footnoteOf(platform.id, platform.helper) }}</p>
        </div>
      </article>
    </div>
    <p class="mt-6 text-soft">{{ requirements }}</p>
  </section>
</template>
