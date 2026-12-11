type AnalyticsConsentChoice = 'unset' | 'accepted' | 'rejected'

declare global {
  interface Window {
    dataLayer?: unknown[][]
    gtag?: (...args: unknown[]) => void
  }
}

const CONSENT_STORAGE_KEY = 'migs-makers-analytics-consent'
const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000

export function useAnalyticsConsent() {
  const consent = useState<AnalyticsConsentChoice>('analytics-consent', () => 'unset')
  const preferencesOpen = useState('analytics-consent-preferences-open', () => false)
  const config = useRuntimeConfig()
  const measurementId = String(config.public.gaMeasurementId || '').trim()

  function loadGoogleAnalytics() {
    if (!measurementId) return
    if (!/^G-[A-Z0-9]+$/.test(measurementId)) {
      console.error('NUXT_PUBLIC_GA_MEASUREMENT_ID debe tener el formato G-XXXXXXXXXX.')
      return
    }

    if (document.querySelector('script[data-google-analytics]')) return

    const dataLayer = window.dataLayer || []
    window.dataLayer = dataLayer
    const gtag = (...args: unknown[]) => dataLayer.push(args)
    window.gtag = gtag
    gtag('js', new Date())
    gtag('config', measurementId, { send_page_view: false })

    const script = document.createElement('script')
    script.async = true
    script.dataset.googleAnalytics = 'true'
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
    script.addEventListener('error', () => {
      console.error('No se pudo cargar Google Analytics.')
    })
    document.head.appendChild(script)
  }

  function trackPageView() {
    if (!import.meta.client || consent.value !== 'accepted' || !window.gtag) return

    window.gtag('event', 'page_view', {
      page_location: `${window.location.origin}${window.location.pathname}`,
      page_title: document.title
    })
  }

  function initializeConsent() {
    const storedValue = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (storedValue) {
      const [storedChoice, expiresAt] = storedValue.split(':')

      if ((storedChoice === 'accepted' || storedChoice === 'rejected') && Number(expiresAt) > Date.now()) {
        consent.value = storedChoice
      } else {
        localStorage.removeItem(CONSENT_STORAGE_KEY)
      }
    }

    preferencesOpen.value = consent.value === 'unset'

    if (consent.value === 'accepted') {
      loadGoogleAnalytics()
      trackPageView()
    }
  }

  function chooseConsent(choice: Exclude<AnalyticsConsentChoice, 'unset'>) {
    const previousChoice = consent.value
    localStorage.setItem(CONSENT_STORAGE_KEY, `${choice}:${Date.now() + CONSENT_TTL_MS}`)
    consent.value = choice
    preferencesOpen.value = false

    if (choice === 'accepted') {
      loadGoogleAnalytics()
      trackPageView()
    } else if (previousChoice === 'accepted') {
      window.location.reload()
    }
  }

  function openConsentSettings() {
    preferencesOpen.value = true
  }

  return {
    consent,
    preferencesOpen,
    chooseConsent,
    initializeConsent,
    openConsentSettings,
    trackPageView
  }
}
