import mixpanel from "mixpanel-browser"

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN

/**
 * Event name previously produced by the Segment → Mixpanel destination for
 * `analytics.page()` calls. Kept so existing Mixpanel reports keep working.
 */
export const PAGE_VIEW_EVENT = "Market Page Visit"

let isInitialized = false

function initMixpanel(): boolean {
  if (isInitialized) return true

  // Match the previous Segment behavior: only send analytics from production builds.
  if (
    typeof window === "undefined" ||
    !MIXPANEL_TOKEN ||
    process.env.NODE_ENV !== "production"
  ) {
    return false
  }

  try {
    mixpanel.init(MIXPANEL_TOKEN, {
      // Page views are tracked manually so the event name stays compatible.
      track_pageview: false,
    })
    isInitialized = true
  } catch (error) {
    console.error("Failed to initialize Mixpanel:", error)
  }

  return isInitialized
}

export function trackEvent(
  eventName: string,
  props?: Record<string, unknown>
): void {
  if (!initMixpanel()) return

  try {
    mixpanel.track(eventName, props)
  } catch (error) {
    console.error("Failed to track event:", eventName, error)
  }
}

export function trackPageView(): void {
  const canonical = document
    .querySelector("link[rel='canonical']")
    ?.getAttribute("href")

  // Same property names Segment's page() call sent.
  trackEvent(PAGE_VIEW_EVENT, {
    path: location.pathname,
    url: location.href,
    search: location.search,
    title: document.title,
    referrer: document.referrer,
    ...(canonical ? { canonical_url: canonical } : {}),
  })
}
