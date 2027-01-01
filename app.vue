<script setup lang="ts">
const title = 'LucidClip — Privacy-First Clipboard Manager'
const description = 'LucidClip is a native clipboard manager designed for developers and power users who care about privacy, speed, and reliability.'
const ogImage = 'https://lucidclip.app/images/og-image.png'

// The titles already name LucidClip: the SEO module must not add it again.
useHead({titleTemplate: '%s'})

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage,
  ogType: 'website',
  ogSiteName: 'LucidClip',
  twitterTitle: title,
  twitterDescription: description,
  twitterSite: '@lucidclipapp',
  twitterCreator: '@lucidclipapp',
  twitterImage: ogImage,
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
</template>
