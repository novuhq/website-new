import { PLANS, type TPlanId } from "./plans"

// The closing actions are the Free and Enterprise plan buttons again, so
// the page ends on the same two choices it opened with.
const CTA_PLAN_IDS: readonly TPlanId[] = ["free", "enterprise"]

export const PRICING_CTA = {
  title: "Start free. Decide later.",
  description:
    "10,000 workflow runs a month with every channel included. Create a free account and send your first notification before your coffee gets cold.",
  plans: PLANS.filter((plan) => CTA_PLAN_IDS.includes(plan.id)),
}
