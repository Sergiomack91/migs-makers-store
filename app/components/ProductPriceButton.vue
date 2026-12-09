<script setup lang="ts">
import type { ProductPriceOption } from '~/data/products'

const props = defineProps<{
  productName: string
  price?: number
  priceOptions?: ProductPriceOption[]
  priceNote?: string
}>()

const dialog = ref<HTMLDialogElement | null>(null)
const { whatsappUrl } = useStorefrontContact()
const whatsappLink = computed(() => whatsappUrl(
  `Hola, me interesa el producto «${props.productName}». ¿Me podéis confirmar su disponibilidad?`,
))
function formatPrice(price: number) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(price)
}

const formattedPrice = computed(() => props.price === undefined ? '' : formatPrice(props.price))

function closeOnBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) {
    dialog.value?.close()
  }
}
</script>

<template>
  <div>
    <button
      type="button"
      class="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-migs-text bg-migs-text px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-migs-logo hover:bg-migs-logo focus:outline-none focus:ring-2 focus:ring-migs-text"
      :aria-label="`Ver precio de ${productName}`"
      @click="dialog?.showModal()"
    >
      Precio
    </button>

    <Teleport to="body">
      <dialog
        ref="dialog"
        class="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-migs-text shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        :aria-label="`Precio de ${productName}`"
        @click="closeOnBackdrop"
      >
        <div class="p-6 sm:p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-migs-text">Precio</p>
              <h2 class="mt-2 text-xl font-semibold text-migs-logo">{{ productName }}</h2>
            </div>
            <button
              type="button"
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-migs-text transition-colors hover:bg-migs-bg hover:text-migs-logo focus:outline-none focus:ring-2 focus:ring-migs-logo"
              aria-label="Cerrar popup"
              autofocus
              @click="dialog?.close()"
            >
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <div v-if="priceOptions?.length" class="mt-6 max-h-64 divide-y divide-migs-border/50 overflow-y-auto">
            <div v-for="option in priceOptions" :key="option.label" class="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <span class="text-sm">{{ option.label }}</span>
              <span class="shrink-0 text-sm font-semibold text-migs-logo">
                <template v-if="option.isAddon">+ </template>
                {{ option.price === undefined ? 'Consultar' : formatPrice(option.price) }}
              </span>
            </div>
          </div>
          <p v-else-if="formattedPrice" class="mt-6 text-3xl font-semibold tracking-tight text-migs-logo">
            {{ formattedPrice }}
          </p>
          <p v-else class="mt-6 text-base font-medium text-migs-logo">
            {{ priceNote || 'Precio disponible bajo consulta.' }}
          </p>

          <a
            v-if="whatsappLink"
            :href="whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-migs-logo px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-migs-text focus:outline-none focus:ring-2 focus:ring-migs-logo focus:ring-offset-2"
          >
            Consultar disponibilidad
          </a>
          <p v-else class="mt-6 text-sm leading-relaxed text-migs-text">
            WhatsApp no está configurado. Puedes cerrar esta ventana y contactarnos por otro canal.
          </p>

          <button
            type="button"
            class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-migs-border px-5 py-2.5 text-sm font-semibold text-migs-logo transition-colors hover:bg-migs-bg focus:outline-none focus:ring-2 focus:ring-migs-logo"
            @click="dialog?.close()"
          >
            Cerrar
          </button>
        </div>
      </dialog>
    </Teleport>
  </div>
</template>
