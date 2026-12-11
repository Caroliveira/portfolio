<script setup lang="ts">
// Decorative sealed envelope, postmarked with today's date. Shown once the request form is sent.
const { locale } = useI18n()
const date = new Date()
const day = date.toLocaleDateString(locale.value === 'pt' ? 'pt-BR' : 'en-US', { day: '2-digit', month: 'short' }).replace(' de ', ' ').replace('.', '').toUpperCase()
</script>

<template>
  <svg viewBox="0 0 260 180" class="letter w-full h-auto overflow-visible" aria-hidden="true">
    <!-- Envelope -->
    <rect x="10" y="20" width="240" height="150" rx="3" fill="#F3E3C3" stroke="#121212" stroke-opacity=".18" />
    <path d="M10 170 L104 92 M250 170 L156 92" fill="none" stroke="#121212" stroke-opacity=".16" />
    <path d="M10 22 L130 116 L250 22" fill="#EBD6AC" stroke="#121212" stroke-opacity=".22" stroke-linejoin="round" />
    <!-- Wax seal -->
    <g class="seal">
      <path d="M130 88c8-1 13 4 19 9s7 11 5 18-5 14-13 16-16 3-23-1-12-10-12-18 4-14 10-18 8-5 14-6z" fill="#B34D2E" />
      <circle cx="130" cy="110" r="15" fill="none" stroke="#fff" stroke-opacity=".35" />
      <path d="M130 119c-7-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 12z" fill="#fff" />
    </g>
    <!-- Postmark -->
    <g class="postmark" fill="none" stroke="#2C3B24" stroke-width="1.8">
      <circle cx="214" cy="42" r="27" />
      <circle cx="214" cy="42" r="21" stroke-width="1" />
      <path d="M184 34q-8-5-16 0t-16 0-16 0M183 42q-8-5-16 0t-16 0-16 0M184 50q-8-5-16 0t-16 0-16 0" />
      <text x="214" y="40" text-anchor="middle" fill="#2C3B24" stroke="none" font-size="10" font-weight="900" font-family="Inter, sans-serif">{{ day }}</text>
      <text x="214" y="52" text-anchor="middle" fill="#2C3B24" stroke="none" font-size="9" font-weight="700" font-family="Inter, sans-serif">{{ date.getFullYear() }}</text>
    </g>
  </svg>
</template>

<style scoped>
.letter { animation: arrive 700ms cubic-bezier(0.34, 1.4, 0.64, 1) both; }
.seal, .postmark { transform-box: fill-box; transform-origin: center; }
.postmark { opacity: 0.75; transform: rotate(-12deg); animation: stamp 350ms 750ms ease-in backwards; }

@keyframes arrive {
  from { opacity: 0; transform: translateY(-40px) rotate(-8deg); }
}
@keyframes stamp {
  from { opacity: 0; transform: rotate(-12deg) scale(1.8); }
}
@media (prefers-reduced-motion: reduce) {
  .letter, .postmark { animation: none; }
}
</style>
