<script setup lang="ts">
// Sets <html lang>, the canonical URL, hreflang alternates and og:locale for the current language.
const i18nHead = useLocaleHead({ seo: true })

useHead(() => ({
  htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang },
  link: [...(i18nHead.value.link || [])],
  meta: [...(i18nHead.value.meta || [])]
}))
</script>

<template>
  <NuxtLayout>
    <main class="relative">
      <NuxtPage />
    </main>
  </NuxtLayout>
</template>

<style>
@media (prefers-reduced-motion: no-preference) {
  .theme-fade-enter-active,
  .theme-fade-leave-active {
    transition: opacity 0.5s ease, transform 0.5s ease;
  }

  .theme-fade-enter-from {
    opacity: 0;
    transform: translateY(10px);
  }

  .theme-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .theme-fade-enter-active,
  .theme-fade-leave-active {
    transition: opacity 0.5s ease;
  }
  .theme-fade-enter-from,
  .theme-fade-leave-to {
    opacity: 0;
  }
}

body {
  margin: 0;
  overflow-x: hidden;
}
</style>
