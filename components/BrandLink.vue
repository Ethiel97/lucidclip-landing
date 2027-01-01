<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {nav} = landingContent
</script>

<template>
  <NuxtLink to="/" class="flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-tight">
    <img src="/images/logo-72.webp" alt="" width="36" height="36">
    <span>{{ nav.logo }}</span>
  </NuxtLink>
</template>
