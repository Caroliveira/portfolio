<script setup lang="ts">
const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const target = computed(() => (locale.value === 'pt' ? 'en' : 'pt'))

// Remembered choice; functions/index.ts reads it so "/" stops following the browser language.
const langCookie = useCookie<string | null>('lang', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', path: '/' })
const rememberChoice = () => { langCookie.value = target.value }
</script>

<template>
  <NuxtLink
    :to="switchLocalePath(target)"
    :hreflang="target === 'pt' ? 'pt-BR' : 'en-US'"
    :lang="target === 'pt' ? 'pt-BR' : 'en-US'"
    :aria-label="t('common.switchLangAria')"
    @click="rememberChoice"
    class="group inline-flex items-center gap-2 font-handwriting text-xl md:text-2xl text-ink/50 hover:text-terra-orange transition-colors duration-300"
  >
    <span class="inline-block px-2 py-0.5 border border-ink/15 bg-paper-highlight text-[10px] font-sans font-black uppercase tracking-[0.2em] text-moss-dark rotate-[-3deg] group-hover:rotate-[2deg] group-hover:border-terra-orange/40 transition-transform duration-300" aria-hidden="true">
      {{ target === 'pt' ? 'PT' : 'EN' }}
    </span>
    <span>{{ t('common.switchLang') }}</span>
  </NuxtLink>
</template>
