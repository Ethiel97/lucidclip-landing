<script setup lang="ts">
import type {NuxtError} from '#app'

const {error} = defineProps<{ error: NuxtError }>()

const missing = error.statusCode === 404
const title = missing ? 'This page does not exist' : 'Something went wrong'
const text = missing
  ? 'The address may be mistyped, or the page may have moved.'
  : 'The page could not be displayed. Please try again in a moment.'

useHead({title: `${title} — LucidClip`, titleTemplate: '%s', htmlAttrs: {lang: 'en'}})
useSeoMeta({robots: 'noindex'})

// Leaving the error page needs more than a link: the error itself has to be cleared.
const leave = (redirect: string) => clearError({redirect})
</script>

<template>
  <NuxtLayout name="main-layout" class="bg-night">
    <PageHero :title="title" :subtitle="text">
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="/" class="btn btn-white" @click.prevent="leave('/')">Back to home</a>
        <a href="/download" class="btn btn-outline" @click.prevent="leave('/download')">Download LucidClip</a>
      </div>
    </PageHero>
  </NuxtLayout>
</template>
