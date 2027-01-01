<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

definePageMeta({layout: 'main-layout'})
usePageMeta('Subscription activated', 'Your subscription is active. Open LucidClip to continue.')

const route = useRoute()
const {open} = useOpenLucidClip()

const openApp = () => {
  const token = route.query.customer_session_token
  open('upgrade/success', typeof token === 'string' && token ? {customer_session_token: token} : undefined)
}
</script>

<template>
  <CheckoutResultCard tone="success" :content="landingContent.checkout.success" @open="openApp"/>
</template>
