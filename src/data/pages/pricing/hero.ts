import type { TPlanId } from "@/data/pages/pricing/plans"

/** Plan-specific card content; name, price, note and CTA live in `PLANS`. */
export interface IPricingHeroPlan {
  /** Usage line above the meter, e.g. "30K workflow runs / mo". */
  runsLabel: string
  /** Lit segments in the usage meter, out of `PRICING_HERO.meterSegments`. */
  meterFilled: number
  includesHeading: string
  includes: readonly {
    label: string
    /** Show the row of channel marks after the label. */
    showChannels?: boolean
  }[]
}

export interface IPricingHeroSpec {
  label: string
  values: readonly {
    label: string
    icon:
      | "aws"
      | "gcp"
      | "azure"
      | "on-prem"
      | "k8s"
      | "helm"
      | "topology"
      | "your-data"
  }[]
}

export interface IPricingHeroSelfHosted {
  eyebrow: string
  title: string
  titleMuted: string
  cta: string
  specs: readonly IPricingHeroSpec[]
}

export interface IPricingHero {
  title: string
  titleMuted: string
  description: string
  perks: readonly string[]
  billing: {
    label: string
    monthly: string
    annually: string
    annualBadge: string
  }
  perMonth: string
  recommended: string
  /** Segments in every usage meter. */
  meterSegments: number
  plans: Record<TPlanId, IPricingHeroPlan>
  annotations: {
    free: string
    /** Swapped in for a moment when the Free price is clicked. */
    freeEasterEgg: string
    enterprise: string
  }
  /** Accessible name for the Free price button. */
  freePriceLabel: string
  selfHosted: IPricingHeroSelfHosted
  brandsLabel: string
}

/** Where a self-hosted Novu runs; also shown in the hosting section. */
export const SELF_HOSTED_RUNS_ON = {
  label: "Runs on",
  values: [
    { label: "AWS", icon: "aws" },
    { label: "Google Cloud", icon: "gcp" },
    { label: "Azure", icon: "azure" },
    { label: "On-prem", icon: "on-prem" },
  ],
} as const satisfies IPricingHeroSpec

export const PRICING_HERO: IPricingHero = {
  title: "Pay for the workflow,",
  titleMuted: "not every message in it.",
  description:
    "The fallback email, the SMS and the push inside a run cost nothing extra.",
  perks: [
    "No credit card",
    "10,000 runs free, monthly",
    "Every channel, every plan",
  ],
  billing: {
    label: "Billing period",
    monthly: "Monthly",
    annually: "Annually",
    annualBadge: "10% off",
  },
  perMonth: "/month",
  recommended: "Recommended",
  meterSegments: 40,
  plans: {
    free: {
      runsLabel: "10K workflow runs / mo",
      meterFilled: 5,
      includesHeading: "Includes",
      includes: [
        { label: "Every channel", showChannels: true },
        { label: "Unlimited subscribers" },
        { label: "5 workflows" },
        { label: "2 environments" },
        { label: "3 team members" },
        { label: "24-hour activity feed" },
      ],
    },
    pro: {
      runsLabel: "30K workflow runs / mo",
      meterFilled: 11,
      includesHeading: "Everything in Free, plus",
      includes: [
        { label: "20 workflows" },
        { label: "7-day activity feed" },
        { label: "Remove Novu branding" },
        { label: "Advanced email editor" },
        { label: "Higher rate limits" },
      ],
    },
    team: {
      runsLabel: "250K workflow runs / mo",
      meterFilled: 31,
      includesHeading: "Everything in Pro, plus",
      includes: [
        { label: "100 workflows" },
        { label: "Up to 10 environments" },
        { label: "Unlimited team members" },
        { label: "Role-based access control" },
        { label: "90-day activity feed" },
        { label: "600 RPS trigger limit" },
      ],
    },
    enterprise: {
      runsLabel: "5M+ workflow runs / mo",
      meterFilled: 40,
      includesHeading: "Everything in Team, plus",
      includes: [
        { label: "SSO and SAML" },
        { label: "SCIM provisioning" },
        { label: "HIPAA BAA" },
        { label: "Custom SLA" },
        { label: "Self-hosted deployment" },
      ],
    },
  },
  annotations: {
    free: "Free forever, not a trial.",
    freeEasterEgg: "Still $0.",
    enterprise: "Run Novu on our cloud or on yours.",
  },
  freePriceLabel: "Free plan price",
  selfHosted: {
    eyebrow: "Novu Enterprise Edition",
    title: "Run Novu inside your",
    titleMuted: "own infrastructure.",
    cta: "Book a meeting",
    specs: [
      SELF_HOSTED_RUNS_ON,
      {
        label: "Deploys with",
        values: [
          { label: "Kubernetes", icon: "k8s" },
          { label: "Helm", icon: "helm" },
        ],
      },
      {
        label: "Topology",
        values: [
          { label: "Multi-region or fully air-gapped", icon: "topology" },
        ],
      },
      {
        label: "Your data",
        values: [{ label: "Never leaves your network", icon: "your-data" }],
      },
    ],
  },
  brandsLabel: "Notifications brands count on",
}
