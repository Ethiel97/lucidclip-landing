/** Title and description of an inner page, for search engines and sharing. */
export const usePageMeta = (name: string, description: string) => {
  const title = `${name} — LucidClip`
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    twitterTitle: title,
    twitterDescription: description
  })
}
