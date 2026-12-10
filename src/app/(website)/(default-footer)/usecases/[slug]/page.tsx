import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  FAQ_SECTION,
  MULTI_CHANNEL_METADATA,
  MULTI_CHANNEL_SLUG,
  toPlainText,
} from "@/data/pages/usecase-multi-channel"
import {
  FAQ_SECTION as MULTI_TENANCY_FAQ_SECTION,
  MULTI_TENANCY_METADATA,
  MULTI_TENANCY_SLUG,
} from "@/data/pages/usecase-multi-tenancy"

import { getMetadata } from "@/lib/get-metadata"
import { safeJsonLdStringify } from "@/lib/json-ld"
import {
  isUseCaseSlug,
  USE_CASE_PAGES,
} from "@/components/pages/usecases/child-data"
import MultiChannelPage from "@/components/pages/usecases/multi-channel/page"
import MultiTenancyPage from "@/components/pages/usecases/multi-tenancy/page"
import { USE_CASE_SLUGS } from "@/components/pages/usecases/types"
import UseCasePage from "@/components/pages/usecases/use-case-page"

interface UseCaseRouteProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return USE_CASE_SLUGS.map((slug) => ({ slug }))
}

const toFaqJsonLd = (items: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: toPlainText(answer) },
  })),
})

const multiChannelFaqJsonLd = toFaqJsonLd(FAQ_SECTION.items)
const multiTenancyFaqJsonLd = toFaqJsonLd(MULTI_TENANCY_FAQ_SECTION.items)

export async function generateMetadata({
  params,
}: UseCaseRouteProps): Promise<Metadata> {
  const { slug } = await params
  const pathname = `/usecases/${slug}/`

  if (slug === MULTI_CHANNEL_SLUG) {
    return getMetadata({ pathname, ...MULTI_CHANNEL_METADATA })
  }

  if (slug === MULTI_TENANCY_SLUG) {
    return getMetadata({ pathname, ...MULTI_TENANCY_METADATA })
  }

  if (!isUseCaseSlug(slug)) {
    notFound()
  }

  return getMetadata({ pathname, ...USE_CASE_PAGES[slug].metadata })
}

export default async function UseCaseRoute({ params }: UseCaseRouteProps) {
  const { slug } = await params

  if (slug === MULTI_CHANNEL_SLUG) {
    return (
      <>
        <MultiChannelPage />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLdStringify(multiChannelFaqJsonLd),
          }}
        />
      </>
    )
  }

  if (slug === MULTI_TENANCY_SLUG) {
    return (
      <>
        <MultiTenancyPage />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLdStringify(multiTenancyFaqJsonLd),
          }}
        />
      </>
    )
  }

  if (!isUseCaseSlug(slug)) {
    notFound()
  }

  return <UseCasePage data={USE_CASE_PAGES[slug]} />
}
