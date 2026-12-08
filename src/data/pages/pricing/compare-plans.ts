/**
 * "Compare plans" table on /pricing, also used for the /pricing.md alternate.
 *
 * Pure data: labels and values are plain strings, icons, flags and brand
 * marks are keys that the component layer maps to assets. Values follow
 * PLAN_IDS order: [Free, Pro, Team, Enterprise]. `true` renders a check,
 * `false` a dash (in markdown: "Yes" / "No").
 */

export type TCompareValue = string | boolean

export type TCompareValues = readonly [
  free: TCompareValue,
  pro: TCompareValue,
  team: TCompareValue,
  enterprise: TCompareValue,
]

export type TCompareGroupIcon =
  | "platform"
  | "channels"
  | "workflow"
  | "agents"
  | "components"
  | "security"
  | "compliance"
  | "residency"
  | "hosting"

/** Brand marks shown after a row's label. */
export type TCompareMark = "google" | "github"

/** Region flag shown before a row's label; keys match REGION_FLAGS. */
export type TCompareFlag = "US" | "EU" | "UK" | "SG" | "AU" | "JP" | "KR"

export interface ICompareRow {
  label: string
  values: TCompareValues
  /** Leading region flag. */
  flag?: TCompareFlag
  /** Trailing brand marks. */
  marks?: readonly TCompareMark[]
  /** Marker after the label pointing at a footnote, e.g. "*". */
  footnote?: string
  /** Short tooltip text for the label. */
  hint?: string
}

export interface ICompareGroup {
  title: string
  icon: TCompareGroupIcon
  rows: readonly ICompareRow[]
}

export const COMPARE_PLANS = {
  title: "Compare plans.",
  subtitle: "Same product. More room to grow.",
  /** Margin note beside the Subscribers row. */
  annotation: ["Never priced", "per user."],
  footnotes: ["* Team workflow limit can be raised on request."],
} as const

const ALL = [true, true, true, true] as const
const ENTERPRISE_ONLY = [false, false, false, true] as const

// prettier-ignore
export const COMPARE_GROUPS: readonly ICompareGroup[] = [
  {
    title: "Platform & Scale",
    icon: "platform",
    rows: [
      { label: "Monthly cost", values: ["$0", "From $30", "From $250", "Custom"] },
      { label: "Included workflow runs", values: ["10K", "30K", "250K", "5M+"] },
      { label: "Additional workflow runs", values: [false, "$1.20 per 1K", "$1.20 per 1K", "Custom"] },
      { label: "Workflows", values: ["5", "20", "100*", "Custom"] },
      { label: "Environments", values: ["2", "2", "Up to 10", "Unlimited"] },
      { label: "Environment variables", values: [false, true, true, true] },
      { label: "Webhooks", values: [false, false, true, true] },
      { label: "Subscribers", values: ["Unlimited", "Unlimited", "Unlimited", "Unlimited"] },
      { label: "Throughput (events RPS)", values: ["60", "240", "600", "Custom"] },
      { label: "Activity feed retention", values: ["24h", "7 days", "90 days", "Custom"] },
    ],
  },
  {
    title: "Channels",
    icon: "channels",
    rows: [
      { label: "Email", values: ALL },
      { label: "In-app inbox", values: ALL },
      { label: "SMS", values: ALL },
      { label: "Push", values: ALL },
      { label: "Chat", values: ALL },
    ],
  },
  {
    title: "Workflow Logic & Delivery",
    icon: "workflow",
    rows: [
      { label: "Delay windows", values: ["24h", "7 days", "90 days", "Custom"] },
      { label: "Digest windows", values: ["24h", "7 days", "90 days", "Custom"] },
      { label: "Throttle window", values: ["1hr", "24hr", "7d", "Custom"] },
      { label: "HTTP step", values: ALL },
      { label: "Step resolvers (code steps)", values: ["1", "10", "Unlimited", "Unlimited"], hint: "Write a step in code instead of the visual editor." },
      { label: "Code-first workflows", values: ALL },
      { label: "Topics", values: ALL },
      { label: "Multi-tenancy support", values: [false, false, true, true] },
    ],
  },
  {
    title: "Agents",
    icon: "agents",
    rows: [
      { label: "Agents", values: ["2", "5", "10", "Unlimited"] },
      { label: "Active channels", values: ["2", "5", "All", "All"] },
      { label: "Included active conversations", values: ["100", "1,000", "5,000", "Custom"] },
      { label: "Agent email", values: ALL },
      { label: "Custom email domains", values: [false, false, true, true] },
    ],
  },
  {
    title: "Components & End-User Features",
    icon: "components",
    rows: [
      { label: "<Inbox /> component", values: ALL },
      { label: "<Preferences /> component", values: ALL },
      { label: "<Subscription /> component", values: ALL, hint: "A subscribe button that lets users follow or mute a topic." },
      { label: "Headless components", values: ALL },
      { label: "Snooze duration", values: ["24h", "90 days", "90 days", "Custom"] },
      { label: "Inbox feed retention", values: ["30 days", "90 days", "90 days", "Custom"] },
      { label: "Email editor (blocks)", values: ALL },
      { label: "Custom layouts", values: ["1", "Unlimited", "Unlimited", "Unlimited"] },
      { label: "Remove Novu branding", values: [false, true, true, true] },
      { label: "Translations (i18n)", values: [false, false, true, true] },
    ],
  },
  {
    title: "Administration & Security",
    icon: "security",
    rows: [
      { label: "Team members", values: ["3", "3", "Unlimited", "Unlimited"] },
      { label: "MFA", values: ALL },
      { label: "Standard SSO (Google/GitHub)", values: ALL, marks: ["google", "github"] },
      { label: "Audit logs", values: ENTERPRISE_ONLY },
      { label: "RBAC", values: [false, false, true, true] },
      { label: "Custom SSO / OIDC", values: ENTERPRISE_ONLY },
      { label: "Directory sync (SCIM)", values: ENTERPRISE_ONLY },
    ],
  },
  {
    title: "Compliance & SLA",
    icon: "compliance",
    rows: [
      { label: "GDPR", values: ALL },
      { label: "SOC 2 / ISO 27001 report", values: [false, false, true, true] },
      { label: "HIPAA BAA", values: ENTERPRISE_ONLY },
      { label: "Custom security reviews", values: ENTERPRISE_ONLY },
      { label: "DPA", values: ["Standard", "Standard", "Standard", "Custom"] },
      { label: "Uptime SLA", values: ["99%", "99.9%", "99.9%", "Custom"] },
      { label: "Support", values: ["Community", "Chat & email", "Priority chat & email", "Priority Slack & email"] },
      { label: "Support response SLA", values: [false, false, "48h", "24h"] },
    ],
  },
  {
    title: "Data Residency",
    icon: "residency",
    rows: [
      { label: "United States", values: ALL, flag: "US" },
      { label: "European Union", values: ALL, flag: "EU" },
      { label: "United Kingdom", values: ENTERPRISE_ONLY, flag: "UK" },
      { label: "Singapore", values: ENTERPRISE_ONLY, flag: "SG" },
      { label: "Australia", values: ENTERPRISE_ONLY, flag: "AU" },
      { label: "Japan", values: ENTERPRISE_ONLY, flag: "JP" },
      { label: "South Korea", values: ENTERPRISE_ONLY, flag: "KR" },
    ],
  },
  {
    title: "Hosting",
    icon: "hosting",
    rows: [
      { label: "Novu Cloud", values: ALL },
      { label: "Self-hosted (Enterprise Edition)", values: ENTERPRISE_ONLY },
    ],
  },
]
