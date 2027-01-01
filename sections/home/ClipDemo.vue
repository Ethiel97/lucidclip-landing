<script setup lang="ts">
import type {DemoClip, DemoClipKind} from '#shared/content/landing'
import {landingContent} from '#shared/content/landing'

const {demo} = landingContent
const {query, incognito, newestId, results, add} = useClipDemo(demo.clips, demo.pageSource)

const status = ref('')
const copiedId = ref<number>()

const icons: Record<DemoClipKind, string> = {
  Text: 'i-lucide-text',
  Link: 'i-lucide-link',
  Snippet: 'i-lucide-code-xml'
}

const record = (text: string) => {
  status.value = add(text) ? `Saved: ${text.slice(0, 60)}` : demo.incognitoNotice
}

const onPageCopy = () => {
  const text = window.getSelection()?.toString() ?? ''
  if (text.trim()) record(text)
}

const write = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false // the browser refused: the demo goes on without it
  }
}

const copyBack = async (clip: DemoClip) => {
  if (!await write(clip.text)) return
  copiedId.value = clip.id
  status.value = `Copied: ${clip.text.slice(0, 60)}`
}

const copyHint = async () => {
  await write(demo.hintSentence)
  record(demo.hintSentence)
}

onMounted(() => document.addEventListener('copy', onPageCopy))
onBeforeUnmount(() => document.removeEventListener('copy', onPageCopy))
</script>

<template>
  <div id="demo" class="scroll-mt-6">
    <div
      class="overflow-hidden rounded-2xl border border-win-line bg-win text-white shadow-window"
      role="region"
      aria-label="LucidClip demo"
    >
      <div class="flex flex-col gap-2.5 border-b border-win-line p-3 sm:flex-row sm:p-4">
        <label class="flex min-h-11 flex-1 items-center gap-3 rounded-full border border-win-edge bg-win-row px-4 focus-within:border-primary-300">
          <UIcon name="i-lucide-search" class="size-4.5 shrink-0 text-win-soft"/>
          <span class="sr-only">{{ demo.searchLabel }}</span>
          <input
            v-model="query"
            type="search"
            autocomplete="off"
            :placeholder="demo.searchLabel"
            class="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-win-soft"
          >
        </label>
        <button
          type="button"
          class="min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-semibold sm:w-52"
          :class="incognito ? 'border-white bg-white text-ink' : 'border-win-edge bg-win-row text-white active:bg-win-line'"
          :aria-pressed="incognito"
          @click="incognito = !incognito"
        >
          {{ incognito ? demo.incognitoOn : demo.incognitoOff }}
        </button>
      </div>

      <!-- fixed height: the page never moves when clips arrive or leave -->
      <ul class="h-[23.5rem] space-y-2 overflow-y-auto overscroll-contain p-3 sm:p-4" tabindex="0" aria-label="Clipboard history">
        <li v-for="clip in results" :key="clip.id" :class="{'clip-new': clip.id === newestId}">
          <button
            type="button"
            class="flex min-h-13 w-full cursor-pointer items-center gap-3 rounded-xl border border-win-line bg-win-row px-3.5 text-left hover:border-primary-300 active:bg-win-line"
            @click="copyBack(clip)"
          >
            <UIcon :name="icons[clip.kind]" class="size-4.5 shrink-0 text-primary-300"/>
            <span class="min-w-0 flex-1 truncate text-[0.9375rem] [font-variant-ligatures:none]">{{ clip.text }}</span>
            <span class="hidden shrink-0 text-sm text-win-soft sm:inline">{{ clip.source }}</span>
            <span class="w-20 shrink-0 text-right text-sm text-win-soft">
              {{ copiedId === clip.id ? 'Copied' : clip.when }}
            </span>
          </button>
        </li>
        <li v-if="!results.length" class="px-2 py-8 text-center text-win-soft">{{ demo.empty }}</li>
      </ul>
    </div>

    <p class="mt-4 flex flex-wrap items-center gap-x-3 text-[0.9375rem] text-mist">
      <span>{{ incognito ? demo.incognitoNotice : demo.hint }}</span>
      <button type="button" class="link min-h-11 cursor-pointer font-semibold text-white" @click="copyHint">
        {{ demo.hintAction }}
      </button>
    </p>
    <p class="sr-only" role="status">{{ status }}</p>
  </div>
</template>

<style scoped>
.clip-new {
  transition: opacity 250ms var(--ease-out), transform 250ms var(--ease-out);
}

@starting-style {
  .clip-new {
    opacity: 0;
    transform: translateY(-0.75rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  @starting-style {
    .clip-new {
      transform: none;
    }
  }
}
</style>
