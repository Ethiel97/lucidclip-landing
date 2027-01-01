<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {productPreview} = landingContent
const {demo} = productPreview
const apps = ref(demo.apps.map(app => ({...app})))
</script>

<template>
  <section id="privacy-preview" class="bg-tint py-20 sm:py-28">
    <div class="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <SectionTitle
          :title="`${productPreview.headline.primary} ${productPreview.headline.secondary}`"
          :subtitle="productPreview.description"
        />
      </div>

      <div class="rounded-2xl bg-win p-4 text-white shadow-window sm:p-6">
        <h3 class="px-1 text-lg font-bold">{{ demo.title }}</h3>
        <ul class="mt-4 space-y-2">
          <li
            v-for="app in apps"
            :key="app.name"
            class="flex items-center gap-4 rounded-xl border border-win-line bg-win-row px-4 py-3"
          >
            <div class="min-w-0 flex-1">
              <p class="font-bold">{{ app.name }}</p>
              <p class="truncate text-[0.9375rem] [font-variant-ligatures:none] text-win-soft">{{ app.ignored ? demo.ignoredLabel : app.sample }}</p>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="!app.ignored"
              :aria-label="`Track ${app.name}`"
              class="group grid h-11 w-14 shrink-0 cursor-pointer place-items-center"
              @click="app.ignored = !app.ignored"
            >
              <span class="flex h-7 w-12 items-center rounded-full border border-win-soft p-0.5 transition-colors duration-150 group-aria-checked:border-primary-500 group-aria-checked:bg-primary-500">
                <span class="size-5 rounded-full bg-white transition-transform duration-200 ease-out group-aria-checked:translate-x-5 motion-reduce:transition-none"/>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
