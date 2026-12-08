/**
 * "Everything included" grid on /pricing, also used for the /pricing.md
 * alternate. Pure data: icons and brand marks are keys that the component
 * layer maps to assets.
 */

import type { TCompareMark } from "./compare-plans"

export type TIncludedIcon =
  | "inbox"
  | "preferences"
  | "digest"
  | "code"
  | "topics"
  | "http"
  | "email-editor"
  | "auth"
  | "regions"
  | "uptime"

export interface IIncludedFeature {
  title: string
  description: string
  icon: TIncludedIcon
  /** Brand marks after the title. */
  marks?: readonly TCompareMark[]
}

export const INCLUDED = {
  title: "Everything included.",
  subtitle: "Even on Free.",
  description: "Launch on Free and pay when you grow.",
  /** Margin note beside the first row. */
  annotation: ["All of it,", "on the $0 plan."],
} as const

// prettier-ignore
export const INCLUDED_FEATURES: readonly IIncludedFeature[] = [
  { title: "<Inbox /> component", description: "A real-time inbox, drop-in.", icon: "inbox" },
  { title: "<Preferences /> component", description: "Per-user channel controls.", icon: "preferences" },
  { title: "Digests and delays", description: "Batch events, send on time.", icon: "digest" },
  { title: "Code-first workflows", description: "Code or visual, your call.", icon: "code" },
  { title: "Topics and <Subscription />", description: "Groups users can subscribe to.", icon: "topics" },
  { title: "HTTP step", description: "Call your APIs mid-workflow.", icon: "http" },
  { title: "Block email editor", description: "Branded emails from blocks.", icon: "email-editor" },
  { title: "MFA and SSO", description: "Google and GitHub sign-in.", icon: "auth", marks: ["google", "github"] },
  { title: "US and EU regions", description: "Keep data in the US or EU.", icon: "regions" },
  { title: "Uptime SLA", description: "99% on Free, 99.9% from Pro.", icon: "uptime" },
]
