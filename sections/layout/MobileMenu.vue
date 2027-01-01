<script setup lang="ts">
import {landingContent} from '#shared/content/landing'

const {nav} = landingContent

// The native dialog keeps the focus inside, closes with Escape and gives the focus back.
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const close = () => dialog.value?.close()
</script>

<template>
  <div>
    <button
      type="button"
      class="grid size-11 cursor-pointer place-items-center rounded-xl"
      aria-label="Open menu"
      aria-haspopup="dialog"
      @click="dialog?.showModal()"
    >
      <UIcon name="i-lucide-menu" class="size-6"/>
    </button>

    <dialog
      ref="dialog"
      aria-label="Menu"
      class="m-0 h-dvh max-h-none w-full max-w-none bg-night p-5 text-white"
    >
      <div class="flex justify-end">
        <button
          type="button"
          class="grid size-11 cursor-pointer place-items-center rounded-xl"
          aria-label="Close menu"
          @click="close"
        >
          <UIcon name="i-lucide-x" class="size-6"/>
        </button>
      </div>
      <nav class="mt-4 flex flex-col" aria-label="Mobile">
        <NuxtLink
          v-for="item in nav.links"
          :key="item.href"
          :to="item.href"
          class="border-b border-night-line py-4 text-2xl font-bold tracking-tight text-mist aria-[current=page]:text-white"
          @click="close"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
    </dialog>
  </div>
</template>
