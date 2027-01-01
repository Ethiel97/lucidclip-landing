<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

definePageMeta({layout: 'main-layout'})

const {hero, protection, appExclusions, neverDo, disclaimer} = landingContent.privacyPage
usePageMeta('Privacy', 'How LucidClip treats clipboard data: history stored on your device, retention you control, and apps you can exclude.')
</script>

<template>
  <div>
    <PageHero :title="hero.title" :subtitle="hero.subheadline"/>

    <section class="wrap py-20 sm:py-28">
      <SectionTitle :title="protection.title"/>
      <dl class="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
        <div v-for="item in protection.items" :key="item.title">
          <dt class="flex items-center gap-3 text-xl font-bold tracking-tight">
            <UIcon :name="item.icon" class="size-5 shrink-0 text-iris"/>
            {{ item.title }}
          </dt>
          <dd class="mt-2 max-w-[60ch] leading-relaxed text-soft">{{ item.description }}</dd>
        </div>
      </dl>
    </section>

    <section class="bg-tint py-20 sm:py-24">
      <div class="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 class="title-lg">{{ appExclusions.title }}</h2>
          <p class="mt-5 text-lg text-soft">{{ appExclusions.body }}</p>
          <ul class="mt-6 divide-y divide-line border-y border-line">
            <li v-for="item in appExclusions.listItems" :key="item" class="flex gap-3 py-3.5">
              <UIcon name="i-lucide-shield" class="mt-1 size-4.5 shrink-0 text-iris"/>
              {{ item }}
            </li>
          </ul>
        </div>
        <div>
          <h2 class="title-lg">{{ neverDo.title }}</h2>
          <ul class="mt-6 divide-y divide-line border-y border-line">
            <li v-for="item in neverDo.items" :key="item" class="flex gap-3 py-3.5">
              <UIcon name="i-lucide-x" class="mt-1 size-4.5 shrink-0 text-iris"/>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="wrap py-16 sm:py-20">
      <h2 class="text-xl font-bold">{{ disclaimer.title }}</h2>
      <p class="mt-3 max-w-[60ch] leading-relaxed text-soft">{{ disclaimer.body }}</p>
    </section>
  </div>
</template>
