<template>
  <div class="flex min-h-svh flex-col">
    <a href="#content" class="btn btn-white fixed left-4 top-3 z-50 -translate-y-24 transition-none focus:translate-y-0">
      Skip to content
    </a>
    <HeaderBar/>
    <main id="content" class="flex-1" tabindex="-1">
      <slot/>
    </main>
    <LazyFooterBar hydrate-on-visible/>
  </div>
</template>
