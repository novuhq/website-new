import { formatPage } from "./page-utils"
import { getAci } from "./pages/aci"
import { getBlogListing, getBlogPost } from "./pages/blog"
import { getChangelog } from "./pages/changelog"
import { getChannelFrameworks } from "./pages/channel-frameworks"
import { getChannels } from "./pages/channels"
import { getComparison } from "./pages/comparison"
import { getConnect } from "./pages/connect"
import { getCustomers } from "./pages/customers"
import { getFaq } from "./pages/faq"
import { getIntegrations } from "./pages/integrations"
import { getPricing } from "./pages/pricing"
import { getStaticMarketingPage, getStaticSanityPage } from "./pages/static"
import { getWebChat } from "./pages/web-chat"
import { getWebChatBuilder } from "./pages/web-chat-builders"
import { isUnsupportedMarkdownPathname } from "./registry"
import type { MarkdownPage, MarkdownPageBuilder, MarkdownResult } from "./types"
import { normalizePathname } from "./url"

const PAGE_BUILDERS: MarkdownPageBuilder[] = [
  getPricing,
  getFaq,
  getConnect,
  getAci,
  getBlogPost,
  getChangelog,
  getCustomers,
  getComparison,
  getWebChat,
  getWebChatBuilder,
  getChannelFrameworks,
  getChannels,
  getStaticSanityPage,
]

export async function getMarkdownPageByPath(
  pathname: string
): Promise<MarkdownResult> {
  const normalized = normalizePathname(pathname)

  if (isUnsupportedMarkdownPathname(normalized)) {
    return { type: "not-found" }
  }

  const direct = await getStaticMarketingPage(normalized)
  if (direct) return { type: "page", page: direct }

  const maybeRedirectOrIntegration = await getIntegrations(normalized)
  if (maybeRedirectOrIntegration) return maybeRedirectOrIntegration

  const maybeBlogListing = await getBlogListing(normalized)
  if (maybeBlogListing) return maybeBlogListing

  for (const builder of PAGE_BUILDERS) {
    const page = await builder(normalized)
    if (page) return { type: "page", page }
  }

  return { type: "not-found" }
}

export function markdownResponseBody(page: MarkdownPage) {
  return formatPage(page)
}
