<script setup lang="ts">
// Home hero: short headline + the product (Cãozada) as the featured card.
const { bio, projects } = usePortfolio()
const { t } = useI18n()
const localePath = useLocalePath()

const featured = computed(() => projects.value.find(p => p.kind === 'product') ?? projects.value[0]!)
</script>

<template>
  <h1 class="text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter uppercase mb-4 mix-blend-multiply">
    <span class="sr-only">{{ bio.name }}, {{ bio.title }}: </span>
    {{ t('home.heroA') }} <span class="text-terra-orange">{{ t('home.heroB') }}</span>
    <template v-if="t('home.heroC')"><br/>{{ t('home.heroC') }}</template>
  </h1>
  <p class="text-xl md:text-2xl font-handwriting max-w-2xl leading-snug text-ink -rotate-1 mb-10 mix-blend-multiply">
    {{ t('home.heroText') }}
  </p>

  <div class="relative w-full max-w-3xl mb-6">
    <span class="absolute -top-4 left-6 z-20 bg-watercolor-ochre/60 px-4 py-1 font-handwriting text-xl border border-ink/5 rotate-[-4deg] shadow-sm">{{ t('home.productTag') }}</span>
    <div class="relative bg-paper-highlight/90 border border-ink/10 shadow-xl rotate-[-0.6deg] p-6 md:p-8 flex flex-col sm:flex-row gap-6 sm:items-center">
      <span class="shrink-0 w-24 h-24 md:w-28 md:h-28 bg-white p-3 shadow-md stamp-edge rotate-[3deg] flex items-center justify-center">
        <img :src="featured.logo" :alt="t('projects.logoAlt', { title: featured.title })" width="88" height="88" class="w-full h-full object-contain mix-blend-multiply" />
      </span>
      <div class="flex-1">
        <h2 class="text-3xl md:text-4xl font-black tracking-tight text-moss-dark leading-none mb-2">{{ featured.title }}</h2>
        <p class="inline-block mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-moss-light">{{ t('home.productFor') }}</p>
        <p class="font-handwriting text-xl text-ink/60 italic mb-3">{{ featured.tagline }}</p>
        <p class="text-base font-medium text-ink-light opacity-90 mb-5">{{ featured.summary }}</p>
        <div class="flex flex-wrap gap-x-8 gap-y-3 items-center">
          <a :href="featured.links.demo" target="_blank" rel="noopener noreferrer"
             class="inline-block px-5 py-2.5 bg-terra-orange text-white text-xs font-black uppercase tracking-[0.2em] shadow-md hover:-translate-y-0.5 hover:shadow-lg transition-all rotate-[-1deg]">
            {{ t('home.visitProduct') }} <span aria-hidden="true">&nearr;</span>
          </a>
          <NuxtLink :to="localePath('/projects')" class="text-xs font-black uppercase tracking-[0.2em] text-moss-light hover:text-terra-orange underline-offset-8 decoration-wavy hover:underline transition-colors">
            {{ t('home.allApps') }} &rarr;
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
