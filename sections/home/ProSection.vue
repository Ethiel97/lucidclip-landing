<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {pro} = landingContent
</script>

<template>
  <section id="pro" class="bg-night py-20 text-white sm:py-28">
    <div class="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <img src="/images/logo-400.webp" alt="" width="128" height="128" loading="lazy" class="size-28 sm:size-32">
        <h2 class="title-lg mt-8">{{ pro.headline }}</h2>
        <p class="mt-5 max-w-[52ch] text-lg leading-relaxed text-mist">{{ pro.subheadline }}</p>
        <NuxtLink to="/pricing" class="btn btn-white mt-8">{{ pro.cta.label }}</NuxtLink>
        <p class="mt-4 text-mist">{{ pro.cta.helper }}</p>
      </div>
      <ul class="divide-y divide-night-line border-y border-night-line">
        <li v-for="item in pro.items" :key="item" class="flex items-center gap-4 py-5 text-xl font-bold">
          <UIcon name="i-lucide-check" class="size-5 shrink-0 text-primary-300"/>
          {{ item }}
        </li>
      </ul>
    </div>
  </section>
</template>
