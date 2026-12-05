import type { Metadata } from "next"
import { SEO_DATA } from "@/constants/seo-data"
import { HOME_FEATURED_CUSTOMERS } from "@/data/pages/home"
import { PRICING_BUILD_VS_BUY } from "@/data/pages/pricing/build-vs-buy"
import { PRICING_CTA } from "@/data/pages/pricing/cta"
import { PRICING_ENTERPRISE } from "@/data/pages/pricing/enterprise"
import { PRICING_FAQ } from "@/data/pages/pricing/faq"
import { PRICING_HERO } from "@/data/pages/pricing/hero"
import { PRICING_HOSTING } from "@/data/pages/pricing/hosting"
import { PLANS } from "@/data/pages/pricing/plans"
import { PRICING_WORKFLOW_RUN } from "@/data/pages/pricing/workflow-run"

import { getMetadata } from "@/lib/get-metadata"
import { safeJsonLdStringify } from "@/lib/json-ld"
import { absoluteUrl, toCanonicalPathname } from "@/lib/site-url"
import { Reveal } from "@/components/ui/reveal"
import { BookADemoSchedulingProvider } from "@/components/pages/book-a-demo/scheduling-provider"
import FAQ from "@/components/pages/faq"
import Cta from "@/components/pages/home/cta"
import FaqAside from "@/components/pages/home/faq-aside"
import FeaturedCustomers from "@/components/pages/home/featured-customers"
import { BillingPeriodProvider } from "@/components/pages/pricing/billing-period"
import BuildVsBuy from "@/components/pages/pricing/build-vs-buy"
import ComparePlans from "@/components/pages/pricing/compare-plans"
import Enterprise from "@/components/pages/pricing/enterprise"
import Hero from "@/components/pages/pricing/hero"
import Hosting from "@/components/pages/pricing/hosting"
import Included from "@/components/pages/pricing/included"
import PlanCta from "@/components/pages/pricing/plan-cta"
import WorkflowRun from "@/components/pages/pricing/workflow-run"

export const metadata: Metadata = getMetadata({
  ...SEO_DATA.pricing,
  markdownPathname: true,
})

export const revalidate = 90

// One rhythm between sections; the shared home sections take it as an
// override of their own spacing.
const SECTION_SPACING = "mt-24 md:mt-28 lg:mt-36 xl:mt-50"

const PAGE_URL = absoluteUrl(toCanonicalPathname(SEO_DATA.pricing.pathname))
const SITE_URL = absoluteUrl("/")
const ORGANIZATION_ID = `${SITE_URL}#organization`
const WEBSITE_ID = `${SITE_URL}#website`
const FAQ_ID = `${PAGE_URL}#faq`
const SOFTWARE_APPLICATION_ID = `${PAGE_URL}#software`

const faqJsonLd = {
  "@type": "FAQPage",
  "@id": FAQ_ID,
  mainEntity: PRICING_FAQ.accordion.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
}

const softwareApplicationJsonLd = {
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_APPLICATION_ID,
  name: "Novu",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  url: PAGE_URL,
  description: SEO_DATA.pricing.description,
  publisher: {
    "@id": ORGANIZATION_ID,
  },
  offers: PLANS.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: PRICING_HERO.plans[plan.id].runsLabel,
    // Custom plans have no public price to state.
    ...(plan.monthlyPrice !== null && {
      price: String(plan.monthlyPrice),
      priceCurrency: "USD",
    }),
  })),
}

function PricingPage() {
  return (
    <div className="font-inter [--section-max-width:80rem]">
      <BookADemoSchedulingProvider utmCampaign="pricing">
        <BillingPeriodProvider>
          <Hero {...PRICING_HERO} />
          <Included className={SECTION_SPACING} />
          <ComparePlans className={SECTION_SPACING} />
        </BillingPeriodProvider>
        <BuildVsBuy className={SECTION_SPACING} {...PRICING_BUILD_VS_BUY} />
        <Hosting className={SECTION_SPACING} {...PRICING_HOSTING} />
        <Enterprise className={SECTION_SPACING} {...PRICING_ENTERPRISE} />
        <FeaturedCustomers
          className={SECTION_SPACING}
          {...HOME_FEATURED_CUSTOMERS}
        />
        <WorkflowRun className={SECTION_SPACING} {...PRICING_WORKFLOW_RUN} />
        <Reveal>
          <FAQ
            {...PRICING_FAQ}
            className={`${SECTION_SPACING} py-0 sm:pb-0 md:py-0 lg:pb-0`}
            titleClassName="text-[2rem] font-normal tracking-plus-tight text-balance md:text-[2.5rem] md:leading-dense lg:text-5xl"
            containerClassName="max-w-3xl gap-y-10 lg:max-w-320"
            itemClassName="border-gray-20 last:border-b"
            triggerClassName="font-normal text-foreground hover:text-gray-80 md:text-lg md:leading-snug"
            contentClassName="max-w-160 text-gray-60 md:pr-12"
            variant="minimal"
            layout="split"
            aside={<FaqAside clickLocation="pricing_faq" />}
            defaultOpenFirst
            keepAnswersInHtml
          />
        </Reveal>
        <Cta
          className="mt-24 md:mt-28 lg:mt-36 xl:mt-40"
          title={PRICING_CTA.title}
          description={PRICING_CTA.description}
        >
          {PRICING_CTA.plans.map((plan) => (
            <PlanCta
              key={plan.id}
              className="sm:w-auto"
              plan={plan}
              clickLocation="pricing_cta"
            />
          ))}
        </Cta>
      </BookADemoSchedulingProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdStringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${PAGE_URL}#webpage`,
                url: PAGE_URL,
                name: SEO_DATA.pricing.title,
                description: SEO_DATA.pricing.description,
                isPartOf: {
                  "@id": WEBSITE_ID,
                },
                publisher: {
                  "@id": ORGANIZATION_ID,
                },
                mainEntity: [
                  { "@id": FAQ_ID },
                  { "@id": SOFTWARE_APPLICATION_ID },
                ],
              },
              faqJsonLd,
              softwareApplicationJsonLd,
            ],
          }),
        }}
      />
    </div>
  )
}

export default PricingPage
