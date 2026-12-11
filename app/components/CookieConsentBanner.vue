<script setup lang="ts">
const route = useRoute()
const {
  consent,
  preferencesOpen,
  chooseConsent,
  initializeConsent,
  trackPageView
} = useAnalyticsConsent()

onMounted(initializeConsent)

watch(() => route.path, () => {
  if (consent.value === 'accepted') {
    trackPageView()
  }
}, { flush: 'post' })
</script>

<template>
  <aside
    v-if="preferencesOpen"
    aria-labelledby="cookie-consent-title"
    class="fixed inset-x-0 bottom-0 z-[60] border-t border-migs-border bg-white px-4 py-5 shadow-2xl sm:px-6"
    role="region"
  >
    <div class="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="max-w-3xl">
        <h2 id="cookie-consent-title" class="text-base font-semibold text-migs-logo">
          Preferencias de cookies
        </h2>
        <p class="mt-1 text-sm leading-relaxed text-migs-text">
          Vercel Analytics ofrece estadísticas agregadas. Google Analytics solo se carga si aceptas.
          Puedes consultar la
          <NuxtLink to="/cookies" class="underline underline-offset-2">política de cookies</NuxtLink>
          y cambiar tu decisión desde allí. La elección se guarda durante 180 días.
        </p>
      </div>

      <div class="flex shrink-0 flex-col gap-2 sm:flex-row">
        <button
          type="button"
          class="min-h-10 rounded-lg border border-migs-border px-4 py-2 text-sm font-semibold text-migs-logo transition-colors hover:bg-migs-bg"
          @click="chooseConsent('rejected')"
        >
          Rechazar Google Analytics
        </button>
        <button
          type="button"
          class="min-h-10 rounded-lg bg-migs-logo px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-migs-text"
          @click="chooseConsent('accepted')"
        >
          Aceptar Google Analytics
        </button>
      </div>
    </div>
  </aside>
</template>
