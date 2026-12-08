import { expect, test } from "@playwright/test"

import { destinations, pricingContract } from "./contracts"
import {
  expectHealthyPage,
  gotoCriticalPage,
  observeApplicationErrors,
} from "./helpers"

test.describe("critical acquisition journeys", () => {
  test(`[${pricingContract.id}] preserves self-serve and enterprise plan handoffs`, async ({
    page,
  }) => {
    const applicationErrors = observeApplicationErrors(page)
    await gotoCriticalPage(page, pricingContract.route)

    await expect(
      page.getByRole("heading", { level: 1, name: pricingContract.heading })
    ).toBeVisible()

    const planCard = (name: string) =>
      page.getByRole("article").filter({
        has: page.getByRole("heading", { level: 2, name, exact: true }),
      })

    for (const plan of pricingContract.selfServePlans) {
      await expect(
        planCard(plan.name).getByRole("link", { name: plan.cta, exact: true })
      ).toHaveAttribute("href", destinations.dashboard)
    }

    await planCard(pricingContract.enterprisePlan.name)
      .getByRole("button", {
        name: pricingContract.enterprisePlan.cta,
        exact: true,
      })
      .click()
    await expect(
      page.locator('[data-cal-namespace="novu-meeting"]')
    ).toHaveAttribute("data-cal-link", /utm_source=pricing_hero_enterprise/)
    expectHealthyPage(applicationErrors)
  })
})
