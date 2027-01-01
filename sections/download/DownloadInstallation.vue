<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {installation} = landingContent.download
</script>

<template>
  <section class="bg-tint py-20 sm:py-24">
    <div class="wrap">
      <SectionTitle :title="installation.title"/>
      <ol class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(step, index) in installation.steps" :key="step.title">
          <span class="grid size-10 place-items-center rounded-full bg-ink font-bold text-white" aria-hidden="true">{{ index + 1 }}</span>
          <h3 class="mt-4 text-lg font-bold">{{ step.title }}</h3>
          <p class="mt-2 leading-relaxed text-soft">
            {{ step.description }}
            <kbd v-if="step.shortcut" class="whitespace-nowrap rounded-md border border-line bg-white px-1.5 py-0.5 font-sans font-bold text-ink">{{ step.shortcut }}</kbd>
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
