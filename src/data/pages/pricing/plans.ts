import { ROUTE } from "@/constants/routes"

const SIGN_UP_URL = String(ROUTE.dashboardV2SignUp)

export const PLAN_IDS = ["free", "pro", "team", "enterprise"] as const

export type TPlanId = (typeof PLAN_IDS)[number]

export type TBillingPeriod = "monthly" | "annually"

export const MONTHS_PER_YEAR = 12

export type TPlanCta = {
  label: string
  /** One primary action per group of plans; the rest are secondary. */
  variant: "primary" | "secondary"
  clickText: string
} & (
  | { kind: "link"; href: string }
  // Opens the sales scheduling modal instead of navigating.
  | { kind: "scheduling" }
)

export interface IPlan {
  id: TPlanId
  name: string
  /** USD per month on monthly billing; `null` for custom pricing. */
  monthlyPrice: number | null
  /** USD per year on annual billing; `null` for custom pricing. */
  annualPrice: number | null
  /** Shown in place of a number when the price is custom. */
  customPriceLabel?: string
  /** One line under the price. */
  note: string
  isRecommended: boolean
  cta: TPlanCta
}

export const PLANS: readonly IPlan[] = [
  {
    id: "free",
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    note: "No credit card required",
    isRecommended: false,
    cta: {
      kind: "link",
      label: "Start for free",
      variant: "primary",
      href: SIGN_UP_URL,
      clickText: "start_for_free",
    },
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 30,
    annualPrice: 330,
    note: "Then $1.20 per 1K extra runs",
    isRecommended: true,
    cta: {
      kind: "link",
      label: "Get started",
      variant: "primary",
      href: SIGN_UP_URL,
      clickText: "get_started",
    },
  },
  {
    id: "team",
    name: "Team",
    monthlyPrice: 250,
    annualPrice: 2700,
    note: "Then $1.20 per 1K extra runs",
    isRecommended: false,
    cta: {
      kind: "link",
      label: "Get started",
      variant: "secondary",
      href: SIGN_UP_URL,
      clickText: "get_started",
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: null,
    annualPrice: null,
    customPriceLabel: "Custom",
    note: "Volume pricing, billed annually",
    isRecommended: false,
    cta: {
      kind: "scheduling",
      label: "Talk to sales",
      variant: "secondary",
      clickText: "talk_to_sales",
    },
  },
]

/**
 * Price per month for a billing period, or `null` when the plan is custom.
 * Annual billing is the yearly price spread over twelve months.
 */
export function getPlanPrice(plan: IPlan, period: TBillingPeriod) {
  if (plan.monthlyPrice === null || plan.annualPrice === null) return null

  return period === "annually"
    ? plan.annualPrice / MONTHS_PER_YEAR
    : plan.monthlyPrice
}

/**
 * USD format for a plan price: whole dollars stay bare ($30), anything else
 * shows cents ($27.50).
 */
export function getPriceFormat(value: number) {
  const fractionDigits = Number.isInteger(value) ? 0 : 2

  return {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  } satisfies Intl.NumberFormatOptions
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", getPriceFormat(value)).format(value)
}
