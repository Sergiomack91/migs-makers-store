<!-- app/pages/cookies.vue -->
<script setup lang="ts">
const { openConsentSettings } = useAnalyticsConsent()
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-20 text-migs-text">
    <h1 class="text-3xl font-medium tracking-tight text-migs-logo mb-4">Política de Cookies</h1>
    <p class="mb-8 text-sm text-migs-text">Última actualización: 11 de diciembre de 2026.</p>

    <section class="space-y-8 text-sm leading-relaxed">
      <div>
        <h2 class="text-lg font-medium text-migs-logo mb-3">1. ¿Qué son las cookies?</h2>
        <p>
          Las cookies son pequeños archivos que un sitio web puede guardar en el navegador. Esta web también utiliza
          almacenamiento local del navegador para recordar la elección sobre Google Analytics.
        </p>
      </div>

      <div>
        <h2 class="text-lg font-medium text-migs-logo mb-3">2. Tecnologías de análisis y almacenamiento</h2>
        <p>
          Estas son las tecnologías de medición configuradas en el sitio:
        </p>
        <div class="mt-4 overflow-x-auto">
          <table class="min-w-full border-collapse text-left">
            <thead>
              <tr class="border-b border-migs-border">
                <th scope="col" class="py-3 pr-4 font-semibold text-migs-logo">Tecnología</th>
                <th scope="col" class="py-3 pr-4 font-semibold text-migs-logo">Finalidad y duración</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-migs-border">
              <tr>
                <th scope="row" class="py-3 pr-4 align-top font-medium">Preferencia de consentimiento</th>
                <td class="py-3 align-top">
                  Se guarda en el almacenamiento local con el nombre
                  <code class="break-all">migs-makers-analytics-consent</code> para recordar si se aceptó o rechazó
                  Google Analytics. Caduca a los 180 días. No es una cookie.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-3 pr-4 align-top font-medium">Vercel Web Analytics</th>
                <td class="py-3 align-top">
                  Mide visitas de forma agregada y no utiliza cookies de terceros. Según Vercel, la identificación
                  temporal de una visita se deriva de la solicitud y se descarta después de 24 horas.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-3 pr-4 align-top font-medium">Google Analytics 4</th>
                <td class="py-3 align-top">
                  Solo se activa después de aceptar. Utiliza cookies propias, como <code>_ga</code> y cookies con el
                  prefijo <code>_ga_</code>, para medir visitas y sesiones. Su duración predeterminada es de hasta
                  dos años; el navegador o la configuración de Google Analytics pueden reducirla o modificarla.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4">
          Si no se acepta Google Analytics, su etiqueta no se carga. Vercel Web Analytics funciona de forma
          independiente. Para más información, consulta las
          <a
            href="https://policies.google.com/privacy?hl=es"
            target="_blank"
            rel="noopener noreferrer"
            class="text-migs-logo underline decoration-migs-border underline-offset-2"
          >políticas de privacidad de Google</a>
          y la
          <a
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            class="text-migs-logo underline decoration-migs-border underline-offset-2"
          >política de privacidad de Vercel</a>.
        </p>
        <button
          type="button"
          class="mt-4 rounded-lg border border-migs-border px-4 py-2 font-semibold text-migs-logo transition-colors hover:bg-migs-bg"
          @click="openConsentSettings"
        >
          Cambiar consentimiento de Google Analytics
        </button>
      </div>

      <div>
        <h2 class="text-lg font-medium text-migs-logo mb-3">3. Retirar el consentimiento y gestionar cookies</h2>
        <p>
          Puedes cambiar o retirar tu decisión en cualquier momento con el botón anterior. Al retirar el
          consentimiento, Google Analytics deja de cargarse en las siguientes páginas; las cookies que ya se hayan
          guardado pueden permanecer hasta su caducidad y también se pueden eliminar desde la configuración del
          navegador. Las instrucciones dependen del navegador:
        </p>
        <ul class="mt-4 space-y-2 list-disc list-inside">
          <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" class="text-migs-logo hover:text-migs-text underline decoration-migs-border underline-offset-2">Configuración para Google Chrome</a></li>
          <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" class="text-migs-logo hover:text-migs-text underline decoration-migs-border underline-offset-2">Configuración para Apple Safari</a></li>
          <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" class="text-migs-logo hover:text-migs-text underline decoration-migs-border underline-offset-2">Configuración para Mozilla Firefox</a></li>
        </ul>
      </div>
    </section>
  </div>
</template>