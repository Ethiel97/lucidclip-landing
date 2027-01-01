<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

definePageMeta({layout: 'main-layout'})
usePageMeta('Checkout canceled', 'No payment was made. You can try again anytime.')

const {open} = useOpenLucidClip()
</script>

<template>
  <CheckoutResultCard tone="error" :content="landingContent.checkout.failure" @open="open('cancel')"/>
</template>
