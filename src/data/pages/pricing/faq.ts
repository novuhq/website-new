import type { IFaqSection } from "@/types/common"

// Answers are plain strings so the page, its FAQPage JSON-LD and the
// /pricing.md alternate all read the same text.
export const PRICING_FAQ = {
  title: "Frequently asked questions",
  accordion: {
    items: [
      {
        question: "What is a workflow run?",
        answer:
          "One workflow executed for one subscriber. Every step and channel inside it is included, so in-app, a delay and a fallback email are still one run. Triggering a workflow to a topic of 100 subscribers counts as 100 runs.",
      },
      {
        question: "Do you charge per message or per user?",
        answer:
          "No. Billing is per workflow run, not per message or per user. A run that sends in-app, email and push counts once, and subscribers are unlimited on every plan.",
      },
      {
        question: "What happens if I go over my plan?",
        answer:
          "We never stop or throttle your notifications. Usage above your plan rolls into on-demand pricing, $1.20 per 1,000 runs on Pro and Team, or your contract rate on Enterprise.",
      },
      {
        question: "Do runs in every environment count?",
        answer:
          "Yes. Pricing is based on the total workflow runs executed across all your environments each month.",
      },
      {
        question: "Can I use Novu for free?",
        answer:
          "Yes. Novu Cloud is free up to 10,000 workflow runs a month, no credit card required. You can also self-host the open-source Novu Community Edition.",
      },
      {
        question: "Do you offer annual or volume discounts?",
        answer:
          "Yes. We offer reduced annual pricing and volume-based tiers. Enterprise customers get custom bundle pricing.",
      },
      {
        question: "Can I self-host Novu?",
        answer:
          "Yes. Novu Community Edition is open source and yours to run. Novu Enterprise Edition adds SSO, RBAC, audit logs, Helm and Kubernetes tooling, and priority support.",
      },
      {
        question: "Which regions do you support?",
        answer:
          "All plans support US and EU regions. Enterprise can use Singapore, the UK, Australia, Japan and South Korea, or request custom regions and VPC hosting.",
      },
      {
        question: "Is Novu HIPAA compliant? Do you sign BAAs?",
        answer: "Yes. The Enterprise plan supports HIPAA compliance and BAAs.",
      },
      {
        question: "What is your SLA?",
        answer:
          "Cloud uptime SLA is 99% on Free, 99.9% on Pro and Team, and custom on Enterprise. Team and Enterprise include a support response SLA, and Enterprise adds a private Slack channel. Free and Community Edition are supported on Discord.",
      },
    ],
  },
} satisfies IFaqSection
