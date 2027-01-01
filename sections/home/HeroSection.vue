<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {hero, featuredOn} = landingContent
</script>

<template>
  <section class="bg-night pb-14 pt-10 text-white sm:pt-16 lg:pb-20">
    <div class="wrap">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <h1 class="title-xl lg:text-[clamp(3rem,4.1vw,3.75rem)]">{{ hero.headline }}</h1>
          <p class="mt-6 max-w-[40ch] text-xl leading-relaxed text-mist">{{ hero.subheadline }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/download" class="btn btn-white">{{ hero.cta.primary }}</NuxtLink>
            <a href="#demo" class="btn btn-outline">{{ hero.cta.secondary }}</a>
          </div>
        </div>
        <LazyClipDemo hydrate-on-idle/>
      </div>

      <div class="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-night-line pt-6">
        <h2 class="text-mist">{{ featuredOn.title }}</h2>
        <a
          v-for="item in featuredOn.items"
          :key="item.label"
          :href="item.href"
          target="_blank"
          rel="noopener"
          class="flex min-h-11 items-center gap-2 font-bold hover:underline"
        >
          <UIcon :name="item.icon" class="size-5"/>
          {{ item.label }}
        </a>
      </div>
    </div>
  </section>
</template>
