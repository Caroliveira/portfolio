<script setup lang="ts">
const { bio, projects, siteUrl, personId } = usePortfolio()
const { t } = useI18n()
const localePath = useLocalePath()

const product = computed(() => projects.value.filter(p => p.kind === 'product'))
const workbench = computed(() => projects.value.filter(p => p.kind === 'personal'))

useSeoMeta({
  title: () => `${t('projects.seoTitle')} | ${bio.value.name}`,
  ogTitle: () => `${t('projects.ogTitle')} ${bio.value.name}`,
  description: () => t('projects.description'),
  ogDescription: () => t('projects.ogDescription'),
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        url: `${siteUrl}${localePath('/projects')}`,
        itemListElement: projects.value.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: p.title,
            description: p.summary,
            alternateName: p.tagline,
            applicationCategory: p.category,
            operatingSystem: p.platforms,
            keywords: p.tech.join(', '),
            image: `${siteUrl}${p.logo}`,
            ...(p.links.demo !== '#' && { url: p.links.demo }),
            author: { '@id': personId }
          }
        }))
      })
    }
  ]
}))
</script>

<template>
  <div class="min-h-screen bg-paper-base text-ink relative font-serif overflow-x-hidden px-2 md:px-20 py-10 md:py-20">
    <!-- Back Navigation -->
    <NuxtLink 
      :to="localePath('/')" 
      class="absolute top-8 left-8 z-50 group flex items-center gap-2 font-handwriting text-2xl text-ink/70 hover:text-terra-orange transition-colors duration-300"
    >
      <span class="text-3xl group-hover:-translate-x-1 transition-transform duration-300" aria-hidden="true">&larr;</span>
      <span>{{ t('common.backToDesk') }}</span>
    </NuxtLink>

    <div class="absolute top-9 right-8 z-50">
      <LangSwitch />
    </div>

    <BackToTop />

    <div class="max-w-7xl mx-auto relative">
      <header class="mb-16 md:mb-24 text-center relative z-20 pt-16 md:pt-0">
        <h1 class="text-5xl sm:text-6xl md:text-9xl font-black uppercase tracking-tighter mix-blend-multiply mb-4 animate-in fade-in slide-in-from-top-12">
          <span class="sr-only">{{ t('projects.srTitle') }}</span>{{ t('projects.titleA') }}<span class="text-terra-orange">{{ t('projects.titleB') }}</span>
        </h1>
        <p class="font-handwriting text-2xl md:text-4xl text-ink/60 -rotate-1 animate-in fade-in slide-in-from-bottom-8 delay-300">
          {{ t('projects.subtitle') }}
        </p>
      </header>

      <div class="relative z-10 pb-40">
        <section aria-labelledby="product-heading" class="mb-24 md:mb-48">
          <div class="flex flex-wrap items-baseline gap-x-6 gap-y-1 mb-8 md:mb-12 px-4 md:px-0">
            <h2 id="product-heading" class="text-sm font-black uppercase tracking-[0.3em] text-moss-dark">{{ t('projects.productHeading') }}</h2>
            <p class="font-handwriting text-2xl text-terra-rust -rotate-1">{{ t('projects.productNote') }}</p>
          </div>
          <ProjectItem v-for="(project, index) in product" :key="project.id" :project="project" :index="index" />
        </section>

        <section aria-labelledby="workbench-heading">
          <div class="flex flex-wrap items-baseline gap-x-6 gap-y-1 mb-8 md:mb-12 px-4 md:px-0">
            <h2 id="workbench-heading" class="text-sm font-black uppercase tracking-[0.3em] text-moss-dark">{{ t('home.moreFromWorkbench') }}</h2>
            <p class="font-handwriting text-2xl text-terra-rust -rotate-1">{{ t('home.workbenchNote') }}</p>
          </div>
          <div class="space-y-16 md:space-y-48">
            <ProjectItem v-for="(project, index) in workbench" :key="project.id" :project="project" :index="index + 1" />
          </div>
        </section>
      </div>

      <HireMe />

      <footer class="text-center pb-40">
        <p class="font-handwriting text-2xl italic text-ink/70">
          {{ t('projects.footer') }}
        </p>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.delay-300 { animation-delay: 300ms; }
</style>
