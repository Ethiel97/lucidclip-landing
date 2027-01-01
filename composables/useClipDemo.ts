import type {DemoClip, DemoClipKind} from '#shared/content/landing'

const MAX_CLIPS = 12
const MAX_LENGTH = 300

const guessKind = (text: string): DemoClipKind => {
  if (/^https?:\/\/\S+$/i.test(text)) return 'Link'
  return /[{};]|=>|<\/|\(\)/.test(text) ? 'Snippet' : 'Text'
}

/** The clipboard history of the hero. Everything stays in the page: nothing is stored or sent. */
export const useClipDemo = (initial: DemoClip[], pageSource: string) => {
  const clips = ref<DemoClip[]>([...initial])
  const query = ref('')
  const incognito = ref(false)
  const newestId = ref<number>()

  const results = computed(() => {
    const words = query.value.toLowerCase().split(/\s+/).filter(Boolean)
    return clips.value.filter((clip) => {
      const haystack = `${clip.text} ${clip.source} ${clip.kind}`.toLowerCase()
      return words.every(word => haystack.includes(word))
    })
  })

  /** Returns false when the text is not recorded. */
  const add = (raw: string) => {
    const text = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_LENGTH)
    if (!text || incognito.value) return false

    const id = Math.max(0, ...clips.value.map(clip => clip.id)) + 1
    const others = clips.value.filter(clip => clip.text !== text)
    clips.value = [{id, kind: guessKind(text), text, source: pageSource, when: 'Just now'}, ...others].slice(0, MAX_CLIPS)
    newestId.value = id
    query.value = ''
    return true
  }

  return {query, incognito, newestId, results, add}
}
