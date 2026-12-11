<!-- app/pages/cookies.vue -->
<script setup lang="ts">
const { openConsentSettings } = useAnalyticsConsent()
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-20 text-migs-text">
    <div class="mb-8 rounded-md border border-migs-border bg-white p-4 text-sm leading-relaxed" role="status">
      <strong class="text-migs-logo">Borrador: no publicar todavía.</strong>
      Revisar las cookies y tecnologías que utilice la versión publicada, incluidos los canales de contacto y cualquier
      integración adicional.
    </div>
    <h1 class="text-3xl font-medium tracking-tight text-migs-logo mb-8">Política de Cookies</h1>

    <section class="space-y-8 text-sm leading-relaxed">
      <div>
        <h2 class="text-lg font-medium text-migs-logo mb-3">1. ¿Qué son las cookies?</h2>
        <p>
          Las cookies y tecnologías similares pueden ser necesarias para ciertas funciones del sitio o utilizarse con
          fines de análisis y personalización. Su uso efectivo depende de la configuración y de los servicios que se
          activen.
        </p>
      </div>

      <div>
        <h2 class="text-lg font-medium text-migs-logo mb-3">2. Estado actual y revisión pendiente</h2>
        <p>
          El sitio incorpora Vercel Web Analytics para obtener estadísticas agregadas. Google Analytics 4,
          solo se carga después de aceptar; la elección se guarda en este navegador durante 180 días. Si se rechaza o
          no se acepta, Google Analytics no se carga.
          La web también utiliza Formspree para gestionar los envíos del formulario y Vercel para alojar el sitio.
          Antes de publicar, hay que revisar las cookies y tecnologías realmente utilizadas, sus finalidades,
          duración, proveedores y transferencias, y completar la información legal aplicable.
        </p>
        <button
          type="button"
          class="mt-4 rounded-lg border border-migs-border px-4 py-2 font-semibold text-migs-logo transition-colors hover:bg-migs-bg"
          @click="openConsentSettings"
        >
          Configurar cookies analíticas
        </button>
      </div>

      <div>
        <h2 class="text-lg font-medium text-migs-logo mb-3">3. Gestión desde el navegador</h2>
        <p>
          Los navegadores permiten consultar y eliminar cookies. Las instrucciones dependen del navegador:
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