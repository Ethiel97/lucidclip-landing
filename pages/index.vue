<script setup lang="ts">
definePageMeta({layout: 'main-layout'})

const title = 'LucidClip, Privacy-first clipboard manager that runs entirely locally'
useSeoMeta({title, ogTitle: title, twitterTitle: title})
</script>

<!-- Sections below the first screen wake up when they are reached: the page answers sooner on a phone. -->
<template>
  <div>
    <HeroSection/>
    <LazyProblemSection hydrate-on-visible/>
    <LazyExclusionsSection hydrate-on-visible/>
    <LazyFeaturesSection hydrate-on-visible/>
    <LazyComparisonSection hydrate-on-visible/>
    <LazyPrivacySection hydrate-on-visible/>
    <LazyProSection hydrate-on-visible/>
  </div>
</template>
