<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {problemSolution} = landingContent
</script>

<template>
  <section class="wrap py-20 sm:py-32">
    <SectionTitle :title="problemSolution.headline"/>

    <div class="mt-12 grid gap-10 md:grid-cols-2 md:gap-0">
      <div
        v-for="item in problemSolution.items"
        :key="item.title"
        :class="item.tone === 'solution' ? 'rounded-3xl bg-tint p-7 sm:p-10' : 'md:py-10 md:pr-12'"
      >
        <h3 class="text-xl font-bold tracking-tight sm:text-2xl">{{ item.title }}</h3>
        <ul class="mt-6 space-y-3 text-lg" :class="item.tone === 'solution' ? 'text-ink' : 'text-soft'">
          <li v-for="line in item.description" :key="line" class="flex gap-3">
            <UIcon
              :name="item.tone === 'solution' ? 'i-lucide-check' : 'i-lucide-x'"
              class="mt-1.5 size-4.5 shrink-0"
              :class="{'text-iris': item.tone === 'solution'}"
            />
            {{ line }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
