import { expect, test } from "@playwright/test"

import { careersContract } from "./contracts"
import {
  expectHealthyPage,
  gotoCriticalPage,
  observeApplicationErrors,
} from "./helpers"

test.describe("careers page", () => {
  test(`[${careersContract.id}] shows how to contact Novu about careers`, async ({
    page,
  }) => {
    const applicationErrors = observeApplicationErrors(page)

    await gotoCriticalPage(page, careersContract.route)
    await expect(
      page.getByRole("heading", { level: 1, name: careersContract.heading })
    ).toBeVisible()

    const contact = page
      .getByRole("heading", { level: 2, name: careersContract.contactHeading })
      .locator("xpath=ancestor::section")
    await expect(
      contact.getByRole("link", { name: careersContract.email })
    ).toHaveAttribute("href", `mailto:${careersContract.email}`)
    await expect(contact.locator("form")).toHaveCount(0)
    expectHealthyPage(applicationErrors)
  })
})
