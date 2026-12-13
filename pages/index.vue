<script setup lang="ts">
import { CONTACT_EMAIL } from '~/composables/usePortfolio'

const { bio, projects, experience, siteUrl, personSchema } = usePortfolio()
const { t, locale } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => `${bio.value.name} | ${bio.value.title}`,
  ogTitle: () => `${bio.value.name} | ${bio.value.title}`,
  description: () => bio.value.philosophy,
  ogDescription: () => bio.value.philosophy,
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: `${siteUrl}${localePath('/')}`,
        mainEntity: personSchema.value
      })
    },
    {
      // A personal site: the publisher is the person, not an organization.
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'Lina Oliveira',
        'alternateName': ['linaoliveira.dev', bio.value.name],
        'url': `${siteUrl}${localePath('/')}`,
        'inLanguage': locale.value === 'pt' ? 'pt-BR' : 'en-US',
        'publisher': { '@type': 'Person', 'name': bio.value.name, 'url': siteUrl }
      })
    }
  ]
}))

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Caroliveira', target: '_blank', classes: 'rotate-[-3deg] hover:rotate-[2deg] hover:text-terra-orange hover:border-terra-orange/30' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/carolina-ribeiro-oliveira', target: '_blank', classes: 'rotate-[2deg] hover:rotate-[-2deg] hover:text-watercolor-ochre hover:border-watercolor-ochre/50' },
  { name: 'Email', url: `mailto:${CONTACT_EMAIL}`, target: '_self', classes: 'rotate-[-1deg] hover:rotate-[3deg] hover:text-terra-rust hover:border-terra-rust/30' }
]

const currentRole = computed(() => experience.value[experience.value.length - 1])

const isAboutOpen = ref(false)

// The product is featured in the hero; the workbench card lists the personal apps.
const otherProjects = computed(() => projects.value.filter(p => p.kind === 'personal'))
</script>

<template>
  <div class="vibrant-watercolor min-h-screen bg-paper-base text-ink relative font-serif overflow-hidden">
    
    <AboutHiddenLayer v-model="isAboutOpen" />

    <div :inert="isAboutOpen" :aria-hidden="isAboutOpen">
      <div class="fixed inset-0 pointer-events-none z-0">
      <div class="absolute top-[-10%] right-[10%] w-[60vw] h-[60vw] bg-terra-orange opacity-20 blur-[120px] ink-bleed"></div>
      <div class="absolute bottom-[-5%] left-[-5%] w-[70vw] h-[50vw] bg-terra-rust opacity-[0.15] blur-[150px] ink-bleed"></div>
      <div class="absolute top-[30%] left-[20%] w-[40vw] h-[40vw] bg-watercolor-ochre opacity-20 blur-[100px] ink-bleed"></div>
        
        <svg class="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
          <path d="M-100,200 Q300,50 600,250 T1200,150" fill="none" stroke="#D2691E" stroke-width="120" filter="url(#bleed)" stroke-linecap="round" />
          <path d="M1200,800 Q800,950 400,750 T-100,850" fill="none" stroke="#E3B448" stroke-width="150" filter="url(#bleed)" stroke-linecap="round" />
        </svg>
      </div>

      <div class="max-w-5xl mx-auto relative z-10 px-6 pt-32 pb-20 md:py-20">
        <header class="mb-24 flex flex-col items-start border-b border-ink/10 pb-12">
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
            <div class="inline-block p-2 px-4 bg-terra-orange text-white font-black text-sm tracking-widest uppercase rotate-[-2deg] shadow-lg ink-bleed-text">
              LINAOLIVEIRA.DEV
            </div>
            <LangSwitch />
          </div>
          <HeroFeatured />

          <div class="flex flex-wrap items-center gap-4 mt-8 relative">
            <span class="font-handwriting text-2xl text-terra-rust -rotate-3 mr-2 mix-blend-multiply">{{ t('home.sayHello') }} &rarr;</span>
            
            <a v-for="link in socialLinks" :key="link.name" 
               :href="link.url" :target="link.target" 
               :rel="link.target === '_blank' ? 'noopener noreferrer' : undefined"
               class="inline-block px-4 py-2 bg-paper-highlight border border-ink/10 shadow-sm text-[10px] font-black uppercase tracking-[0.2em] text-moss-dark hover:-translate-y-1 hover:shadow-md transition-all duration-300 mix-blend-multiply ink-bleed-text"
               :class="link.classes">
              {{ link.name }}
            </a>
          </div>
        </header>

        <div class="space-y-16 lg:space-y-20">
          <NuxtLink :to="localePath('/projects')"
                    class="block relative group transition-all duration-500 hover:-translate-y-2 hover:rotate-[0.5deg] cursor-pointer">
            <PaperCard class="min-h-0">
              <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-10 md:mb-12">
                <h2 class="text-sm font-black uppercase tracking-[0.3em] opacity-70 mix-blend-multiply text-moss-dark">{{ t('home.moreFromWorkbench') }}</h2>
                <p class="font-handwriting text-xl md:text-2xl text-terra-rust -rotate-1 mix-blend-multiply">{{ t('home.workbenchNote') }}</p>
              </div>

              <ul class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 mb-10">
                <li v-for="(project, i) in otherProjects" :key="project.id" class="flex flex-col gap-4 border-b last:border-0 md:[&:nth-child(n+3)]:border-b-0 md:[&:nth-child(n+3)]:pb-0 border-ink/10 pb-8 mix-blend-multiply">
                  <div class="flex items-center gap-4">
                    <div class="shrink-0 w-14 h-14 bg-white p-2 shadow-md flex items-center justify-center stamp-edge transition-transform duration-700"
                         :class="i % 2 === 0 ? 'rotate-[3deg] group-hover:rotate-[-2deg]' : 'rotate-[-3deg] group-hover:rotate-[2deg]'">
                      <img :src="project.logo" alt="" width="40" height="40" loading="lazy" decoding="async" class="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div>
                      <h3 class="text-2xl md:text-[1.7rem] font-black tracking-tight text-moss-dark leading-none">{{ project.title }}</h3>
                      <span v-if="project.links.demo !== '#'" class="inline-flex items-center gap-1.5 mt-2 text-[10px] font-black uppercase tracking-[0.2em] text-moss-light">
                        <span class="w-1.5 h-1.5 rounded-full bg-terra-orange" aria-hidden="true"></span>{{ t('home.live') }}
                      </span>
                    </div>
                  </div>
                  <p class="text-base font-medium opacity-80 text-ink-light">{{ project.summary }}</p>
                </li>
              </ul>

              <span class="text-xs uppercase font-black tracking-[0.3em] text-moss-light group-hover:underline underline-offset-8 decoration-wavy mix-blend-multiply mt-auto group-hover:text-terra-orange transition-colors">{{ t('home.exploreWork') }} &rarr;</span>
            </PaperCard>
          </NuxtLink>

          <div class="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-10">
            <NuxtLink :to="localePath({ path: '/projects', hash: '#contact' })"
                      class="block lg:flex-1 bg-terra-rust text-white p-8 md:p-10 shadow-xl rotate-[-1.2deg] hover:rotate-0 hover:-translate-y-1 transition-transform duration-500">
              <h2 class="text-sm font-black uppercase tracking-[0.3em] mb-6">{{ t('home.hireTag') }}</h2>
              <p class="text-3xl md:text-4xl font-black tracking-tight leading-none mb-4">{{ t('home.hireTitle') }}</p>
              <p class="text-base font-medium mb-7">{{ t('home.hireText') }}</p>
              <span class="inline-block px-5 py-3 bg-paper-highlight text-terra-rust text-xs font-black uppercase tracking-[0.2em] shadow-md">{{ t('home.hireCta') }} <span aria-hidden="true">&rarr;</span></span>
            </NuxtLink>

            <NuxtLink :to="localePath('/experience')"
                      class="block relative group transition-all duration-500 hover:-translate-y-1 hover:-rotate-[0.5deg] cursor-pointer lg:w-[58%]">
              <PaperCard class="min-h-0 md:p-10">
                <h2 class="text-sm font-black uppercase tracking-[0.3em] mb-6 opacity-70 mix-blend-multiply">{{ t('home.career') }}</h2>
                <div class="mix-blend-multiply mb-6">
                  <span class="text-sm font-handwriting text-moss-dark block mb-1 font-bold group-hover:text-terra-orange transition-colors">{{ currentRole.year }}</span>
                  <h3 class="text-xl font-black uppercase text-moss-dark">{{ currentRole.role }}</h3>
                  <p class="text-[10px] uppercase tracking-widest text-ink-light opacity-80">{{ currentRole.company }}</p>
                  <p class="text-base font-medium opacity-80 mt-3 text-ink-light max-w-xl">{{ t('home.careerLine') }}</p>
                </div>
                <span class="text-xs uppercase font-black tracking-[0.3em] text-moss-light group-hover:underline underline-offset-8 decoration-wavy mix-blend-multiply mt-auto group-hover:text-terra-orange transition-colors">{{ t('home.unfoldTimeline') }} &rarr;</span>
              </PaperCard>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.vibrant-watercolor {
  scroll-behavior: smooth;
}
</style>
