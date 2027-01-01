<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {features} = landingContent
</script>

<template>
  <section id="features" class="wrap py-20 sm:py-28">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <SectionTitle :title="features.headline" class="lg:sticky lg:top-12 lg:self-start"/>
      <dl class="divide-y divide-line border-y border-line">
        <div v-for="item in features.items" :key="item.title" class="grid gap-1 py-6 sm:grid-cols-[2fr_3fr] sm:gap-6">
          <dt class="flex items-center gap-3 self-start text-lg font-bold">
            <UIcon :name="item.icon" class="size-5 shrink-0 text-iris"/>
            {{ item.title }}
          </dt>
          <dd class="text-lg text-soft max-sm:pl-8">{{ item.description }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
