<script setup lang="ts">
definePageMeta({layout: 'main-layout'})
usePageMeta('Privacy Policy', 'Read the LucidClip privacy policy.')
</script>

<template>
  <div>
    <PageHero
      title="Privacy Policy"
      subtitle="This policy explains how LucidClip handles your data and protects your privacy."
    />
    <section class="wrap py-16 sm:py-24">
      <div class="max-w-[56ch] space-y-5 text-lg leading-relaxed">
        <p>
          LucidClip is built with a local-first architecture. Your clipboard history stays on your device unless you
          explicitly enable a syncing feature. We do not sell or share your clipboard data with third parties.
        </p>
        <p>
          We may collect minimal operational data required to run the service (such as account identifiers or
          billing-related metadata). We never access the contents of your clipboard.
        </p>
        <p>
          If you have questions about this policy, please contact
          <a class="link text-iris" href="mailto:support@lucidclip.app">support@lucidclip.app</a>.
        </p>
      </div>
    </section>
  </div>
</template>
