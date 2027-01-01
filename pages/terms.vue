<script setup lang="ts">
definePageMeta({layout: 'main-layout'})
usePageMeta('Terms of Service', 'Read the LucidClip terms of service.')
</script>

<template>
  <div>
    <PageHero
      title="Terms of Service"
      subtitle="These terms outline the rules and guidelines for using LucidClip."
    />
    <section class="wrap py-16 sm:py-24">
      <div class="max-w-[56ch] space-y-5 text-lg leading-relaxed">
        <p>
          By using LucidClip, you agree to comply with applicable laws and use the software responsibly. You are
          responsible for the security of your device and any data stored locally.
        </p>
        <p>
          LucidClip is provided “as is” without warranties of any kind. We are not liable for any damages arising
          from the use or inability to use the product.
        </p>
        <p>
          For support or questions about these terms, contact
          <a class="link text-iris" href="mailto:support@lucidclip.app">support@lucidclip.app</a>.
        </p>
      </div>
    </section>
  </div>
</template>
