import type { IBuildVsBuyProps } from "@/components/pages/pricing/build-vs-buy/types"

export const PRICING_BUILD_VS_BUY: Omit<IBuildVsBuyProps, "className"> = {
  title: "Focus on your core product.",
  subtitle: "We’ll handle the notifications.",
  description:
    "Notification infrastructure looks small until you own it. Here’s what comes off your roadmap on day one.",
  annotation: ["Each row is work", "you never maintain."],
  columns: {
    job: "The job",
    build: "You build and maintain",
    novu: "With Novu",
  },
  srLabels: {
    build: "Without Novu:",
    novu: "With Novu:",
  },
  rows: [
    {
      icon: "providers",
      job: "Provider integrations and failover",
      build: "An SDK per provider, plus retries and fallback",
      novu: "Built in, for every channel",
      hasChannelLogos: true,
    },
    {
      icon: "delays",
      job: "Delays, digests and throttling",
      build: "Queues, schedulers and their edge cases",
      novu: "Workflow steps, on every plan",
    },
    {
      icon: "inbox",
      job: "Real-time in-app inbox",
      build: "UI, websockets and storage",
      novu: "Drop in <Inbox />",
    },
    {
      icon: "preferences",
      job: "Subscriber preferences",
      build: "A settings model and UI per channel",
      novu: "Drop in <Preferences />",
    },
    {
      icon: "translations",
      job: "Translations",
      build: "An i18n pipeline for every template",
      novu: "Included from Team",
    },
    {
      icon: "logs",
      job: "Logs and debugging",
      build: "Tracing you build, host and pay for",
      novu: "Activity feed for every workflow run",
    },
    {
      icon: "compliance",
      job: "Compliance",
      build: "Audits you run every year",
      novu: "SOC 2, ISO 27001, HIPAA BAA",
    },
    {
      icon: "enterprise",
      job: "Enterprise readiness",
      build: "Roles, SSO and an audit trail you wire up",
      novu: "RBAC, SSO and audit logs, built in",
    },
    {
      icon: "cost",
      job: "Cost to start",
      build: "Weeks to build, then yours to maintain",
      novu: "$0 to start, no credit card",
    },
  ],
  tallyLabel: "systems you’d own",
}
