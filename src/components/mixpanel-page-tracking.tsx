"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

import { trackPageView } from "@/lib/mixpanel"

const TITLE_POLL_INTERVAL_MS = 50
const TITLE_MAX_WAIT_MS = 2000

export function MixpanelPageTracking() {
  const pathname = usePathname()
  const lastTrackedPathname = useRef<string | null>(null)

  useEffect(() => {
    if (pathname === lastTrackedPathname.current) return

    // Next.js streams route metadata, so <title> can still be empty right after
    // navigation. Wait briefly for it so the event carries the page title.
    const startedAt = Date.now()
    let timeout: number

    const track = () => {
      if (!document.title && Date.now() - startedAt < TITLE_MAX_WAIT_MS) {
        timeout = window.setTimeout(track, TITLE_POLL_INTERVAL_MS)
        return
      }

      lastTrackedPathname.current = pathname
      trackPageView()
    }

    timeout = window.setTimeout(track, 0)
    return () => window.clearTimeout(timeout)
  }, [pathname])

  return null
}
