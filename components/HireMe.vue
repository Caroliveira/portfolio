<script setup lang="ts">
// Service offer that closes the projects page. The home page links here via #contact.
// The form posts to functions/api/contact.ts, which only runs on Cloudflare Pages (not in `nuxt dev`).
import { CONTACT_EMAIL } from '~/composables/usePortfolio'

const { t, locale } = useI18n()
const { public: { turnstileSiteKey } } = useRuntimeConfig()

const form = reactive({ name: '', email: '', message: '', details: '', website: '' })
const status = ref<'idle' | 'sending' | 'sent' | 'robot' | 'tooMany' | 'failed'>('idle')
const sentMessage = ref<HTMLElement>()
const firstName = computed(() => form.name.trim().split(/\s+/)[0])

// The button stays off until hydration, so an early click can't trigger a native form post.
const ready = ref(false)
onMounted(() => { ready.value = true })

// Turnstile (Cloudflare's bot check) loads only once someone starts filling in the form.
// It stays invisible unless Cloudflare needs the person to click.
type Turnstile = { render: (el: HTMLElement, options: object) => string, reset: (id?: string) => void }
const robotCheck = ref<HTMLElement>()
let turnstile: Turnstile | undefined
let widgetId: string | undefined
let token = ''
// True while Cloudflare shows the "confirm you are human" box and waits for a click.
let needsClick = false
let onToken: ((value: string) => void) | undefined

const loadTurnstile = () => new Promise<Turnstile>((resolve, reject) => {
  const win = window as unknown as { turnstile?: Turnstile }
  if (win.turnstile) return resolve(win.turnstile)
  const script = document.createElement('script')
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  script.async = true
  script.onload = () => (win.turnstile ? resolve(win.turnstile) : reject(new Error('turnstile')))
  script.onerror = reject
  document.head.appendChild(script)
})

const startRobotCheck = async () => {
  if (turnstile) return
  try {
    turnstile = await loadTurnstile()
    if (!robotCheck.value) return
    widgetId = turnstile.render(robotCheck.value, {
      'sitekey': turnstileSiteKey,
      'language': locale.value === 'pt' ? 'pt-br' : 'en',
      'appearance': 'interaction-only',
      'theme': 'light',
      'callback': (value: string) => {
        token = value
        needsClick = false
        if (status.value === 'robot') status.value = 'idle'
        onToken?.(value)
      },
      'before-interactive-callback': () => { needsClick = true; onToken?.('') },
      'expired-callback': () => { token = '' },
      'error-callback': () => { token = '' }
    })
  } catch {
    // Without a token the server refuses, and the error message offers the email address.
  }
}

// Waits a little for the check to finish if the person was faster than it.
// Resolves empty when the box needs a click, so the form can ask for it.
const getToken = () => {
  if (token || needsClick) return Promise.resolve(token)
  startRobotCheck()
  return new Promise<string>((resolve) => {
    onToken = resolve
    setTimeout(() => resolve(''), 10_000)
  })
}

const send = async () => {
  if (status.value === 'sending') return
  status.value = 'sending'
  try {
    const turnstileToken = await getToken()
    if (!turnstileToken) {
      status.value = 'robot'
      return
    }
    const body = { ...form, turnstile: turnstileToken }
    // Each token works once.
    token = ''
    turnstile?.reset(widgetId)
    await $fetch('/api/contact', { method: 'POST', body, timeout: 15000 })
    status.value = 'sent'
    await nextTick()
    sentMessage.value?.focus()
  } catch (error) {
    status.value = (error as { status?: number }).status === 429 ? 'tooMany' : 'failed'
  }
}

const labelClass = 'block text-sm font-bold text-moss-dark mb-1.5'
const inputClass = 'block w-full bg-paper border border-ink/40 px-3 py-2.5 text-base font-sans text-ink focus:outline-none focus:border-terra-rust focus:ring-2 focus:ring-terra-rust/40'
</script>

<template>
  <section id="contact" aria-labelledby="hire-title" class="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 md:px-0 mb-24 scroll-mt-12">
    <div class="relative bg-paper-highlight/90 border border-ink/10 shadow-xl rotate-[-0.6deg] p-6 pt-10 md:p-12">
      <span class="absolute -top-4 left-6 bg-watercolor-ochre/60 px-4 py-1 font-handwriting text-xl border border-ink/5 rotate-[-4deg] shadow-sm">{{ t('hire.tag') }}</span>

      <div v-if="status === 'sent'" ref="sentMessage" tabindex="-1" role="status" class="flex flex-col items-center text-center sm:flex-row sm:text-left gap-8 md:gap-12 py-4 sm:py-0 focus:outline-none">
        <LetterReceived class="max-w-[15rem] sm:w-2/5 sm:max-w-none shrink-0 rotate-[-3deg]" />
        <div class="min-w-0">
          <h2 id="hire-title" class="text-3xl md:text-4xl font-black tracking-tight text-moss-dark leading-none mb-4 break-words">{{ t('hire.sentTitle', { name: firstName }) }}</h2>
          <p class="font-handwriting text-2xl md:text-3xl leading-snug text-terra-rust mb-4">{{ t('hire.sentNote') }}</p>
          <p class="text-base text-ink-light [text-wrap:balance]">{{ t('hire.sentText') }}</p>
          <p class="font-bold text-ink break-all">{{ form.email }}</p>
        </div>
      </div>

      <template v-else>
        <h2 id="hire-title" class="text-3xl md:text-5xl font-black tracking-tight text-moss-dark leading-none mb-5">{{ t('hire.title') }}</h2>
        <p class="text-base md:text-lg font-medium text-ink-light mb-8 max-w-xl">{{ t('hire.text') }}</p>

        <form method="post" action="/api/contact" class="space-y-5" @submit.prevent="send" @focusin.once="startRobotCheck">
          <div class="grid md:grid-cols-2 gap-5">
            <div>
              <label for="hire-name" :class="labelClass">{{ t('hire.name') }}</label>
              <input id="hire-name" v-model="form.name" name="name" type="text" autocomplete="name" required maxlength="100" :class="inputClass" />
            </div>
            <div>
              <label for="hire-email" :class="labelClass">{{ t('hire.email') }}</label>
              <input id="hire-email" v-model="form.email" name="email" type="email" autocomplete="email" required maxlength="200" :class="inputClass" />
            </div>
          </div>
          <div>
            <label for="hire-message" :class="labelClass">{{ t('hire.message') }}</label>
            <textarea id="hire-message" v-model="form.message" name="message" rows="5" required maxlength="4000" :class="inputClass"></textarea>
          </div>
          <div>
            <label for="hire-details" :class="labelClass">{{ t('hire.details') }} <span class="font-normal text-ink-light">{{ t('hire.optional') }}</span></label>
            <input id="hire-details" v-model="form.details" name="details" type="text" maxlength="300" :class="inputClass" />
          </div>

          <!-- Honeypot: hidden from people, filled in by bots -->
          <div class="hidden" aria-hidden="true">
            <label for="hire-website">Website</label>
            <input id="hire-website" v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off" />
          </div>

          <div ref="robotCheck"></div>

          <div role="alert">
            <p v-if="status === 'robot' || status === 'tooMany' || status === 'failed'" class="border-l-4 border-terra-rust pl-4 py-1 text-base text-ink">
              {{ t(`hire.${status}`, { email: CONTACT_EMAIL }) }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-x-6 gap-y-4">
            <button type="submit" :disabled="!ready || status === 'sending'"
                    class="px-5 py-3 bg-terra-rust text-white text-xs font-black uppercase tracking-[0.2em] shadow-md hover:-translate-y-0.5 hover:shadow-lg transition-all rotate-[-1deg] disabled:opacity-60 disabled:cursor-wait">
              {{ status === 'sending' ? t('hire.sending') : t('hire.cta') }} <span aria-hidden="true">&rarr;</span>
            </button>
            <p class="font-handwriting text-2xl text-terra-rust -rotate-1">{{ t('hire.replyTime') }}</p>
          </div>

          <p class="text-sm text-ink-light">
            {{ t('hire.privacy') }} {{ t('hire.orWrite') }}
            <a :href="`mailto:${CONTACT_EMAIL}`" class="font-bold text-ink underline underline-offset-2 whitespace-nowrap">{{ CONTACT_EMAIL }}</a>
          </p>
        </form>
      </template>
    </div>
  </section>
</template>
