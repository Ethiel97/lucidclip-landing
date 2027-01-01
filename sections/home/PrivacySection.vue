<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {privacy} = landingContent
</script>

<template>
  <section id="privacy" class="bg-tint py-16 sm:py-24">
    <div class="wrap">
    <SectionTitle :title="privacy.headline"/>
    <ul class="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
      <li v-for="item in privacy.features" :key="item.title">
        <h3 class="text-xl font-bold tracking-tight">{{ item.title }}</h3>
        <p class="mt-2 leading-relaxed text-soft">{{ item.description }}</p>
      </li>
    </ul>
    </div>
  </section>
</template>
