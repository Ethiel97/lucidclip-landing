<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

definePageMeta({layout: 'main-layout'})

const {download} = landingContent
usePageMeta('Download', 'Download LucidClip, the private clipboard manager, for macOS 12 or later and Windows 10 or later.')

// Read here, not in the section: the section wakes up late and would ask for it a second time.
const {data: release} = await useFetch('/api/releases/macos', {default: () => null})
</script>

<template>
  <div>
    <PageHero :title="download.hero.title" :subtitle="download.hero.subheadline"/>
    <LazyDownloadPlatforms :release="release" hydrate-on-idle/>
    <LazyDownloadInstallation hydrate-on-visible/>
  </div>
</template>
