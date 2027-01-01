<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {nav} = landingContent
</script>

<template>
  <header class="bg-night text-white">
    <div class="wrap flex h-18 items-center justify-between gap-3">
      <BrandLink class="max-[359px]:[&>span]:sr-only"/>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Main">
        <NuxtLink
          v-for="item in nav.links"
          :key="item.href"
          :to="item.href"
          class="py-3 text-[0.9375rem] font-semibold text-mist underline-offset-8 hover:text-white aria-[current=page]:text-white aria-[current=page]:underline"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink to="/download" class="btn btn-white min-h-11 px-3.5 py-2 text-[0.9375rem] sm:px-4">
          {{ nav.cta }}
        </NuxtLink>
        <MobileMenu class="md:hidden"/>
      </div>
    </div>
  </header>
</template>
