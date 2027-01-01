<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

definePageMeta({layout: 'main-layout'})

const {hero, story, philosophy, builtWithFlutter} = landingContent.aboutPage
usePageMeta('About', "LucidClip was born from a simple frustration: existing clipboard managers weren't built for clipboard-first workflows.")
</script>

<template>
  <div>
    <PageHero :title="hero.title" :subtitle="hero.subheadline"/>

    <section class="wrap grid gap-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <h2 class="title-lg">{{ story.title }}</h2>
      <p class="max-w-[46ch] text-xl leading-relaxed">{{ story.body }}</p>
    </section>

    <section class="bg-tint py-20 sm:py-28">
      <div class="wrap">
        <SectionTitle :title="philosophy.title"/>
        <dl class="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
          <div v-for="item in philosophy.items" :key="item.title">
            <dt class="text-xl font-bold tracking-tight">{{ item.title }}</dt>
            <dd class="mt-2 max-w-[60ch] leading-relaxed text-soft">{{ item.description }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 class="title-lg">{{ builtWithFlutter.title }}</h2>
        <p class="mt-5 max-w-[40ch] text-lg leading-relaxed text-soft">{{ builtWithFlutter.body }}</p>
      </div>
      <div>
        <ul class="divide-y divide-line border-y border-line">
          <li v-for="item in builtWithFlutter.listItems" :key="item" class="py-3.5">{{ item }}</li>
        </ul>
      </div>
    </section>
  </div>
</template>
