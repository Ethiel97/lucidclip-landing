<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {faq} = landingContent.pricing
</script>

<template>
  <section class="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
    <SectionTitle :title="faq.headline"/>
    <div class="divide-y divide-line border-y border-line">
      <details v-for="item in faq.items" :key="item.question" class="group">
        <summary class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
          {{ item.question }}
          <UIcon name="i-lucide-plus" class="size-5 shrink-0 text-iris group-open:rotate-45"/>
        </summary>
        <p class="max-w-[60ch] pb-6 leading-relaxed text-soft">{{ item.answer }}</p>
      </details>
    </div>
  </section>
</template>
