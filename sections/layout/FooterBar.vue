<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {footer} = landingContent
</script>

<template>
  <footer class="bg-night text-mist">
    <div class="wrap pb-14 sm:pb-16">
      <div class="grid border-t border-night-line pt-14 sm:pt-16 gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <BrandLink class="text-white"/>
          <p class="mt-4 max-w-sm leading-relaxed">{{ footer.tagline }}</p>
          <a
            v-for="item in footer.social"
            :key="item.href"
            :href="item.href"
            target="_blank"
            rel="noopener"
            class="link mt-4 inline-flex min-h-11 items-center gap-2 text-white"
          >
            <UIcon :name="item.icon" class="size-5"/>
            {{ item.label }}
          </a>
        </div>

        <nav v-for="group in footer.links" :key="group.title" :aria-label="group.title">
          <h2 class="font-bold text-white">{{ group.title }}</h2>
          <ul class="mt-2">
            <li v-for="item in group.items" :key="item.label">
              <NuxtLink :to="item.href" class="inline-block py-2 hover:text-white hover:underline">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <p class="mt-10 border-t border-night-line pt-6 text-sm">{{ footer.copyright }}</p>
    </div>
  </footer>
</template>
