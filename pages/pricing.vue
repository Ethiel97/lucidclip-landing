<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

definePageMeta({layout: 'main-layout'})

const {pricing} = landingContent
usePageMeta('Pricing', 'Start free with fast, local-first history. Upgrade for unlimited retention, AI actions, and deeper control.')
</script>

<template>
  <div>
    <PageHero
      :title="`${pricing.hero.headline.primary} ${pricing.hero.headline.secondary}`"
      :subtitle="pricing.hero.subheadline"
    />
    <LazyPricingPlans hydrate-on-idle/>
    <LazyPricingFaq hydrate-on-visible/>
  </div>
</template>
