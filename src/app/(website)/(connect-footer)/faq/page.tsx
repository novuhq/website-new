import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import { SEO_DATA } from "@/constants/seo-data"
import { FAQ_CTA, FAQ_HERO, FAQ_TOPICS, faqAnswerText } from "@/data/pages/faq"
import { PRICING_CTA } from "@/data/pages/pricing/cta"

import { getMetadata } from "@/lib/get-metadata"
import { safeJsonLdStringify } from "@/lib/json-ld"
import { absoluteUrl, toCanonicalPathname } from "@/lib/site-url"
import { cn } from "@/lib/utils"
import { BookADemoSchedulingProvider } from "@/components/pages/book-a-demo/scheduling-provider"
import Hero from "@/components/pages/faq/hero"
import KeyFacts from "@/components/pages/faq/key-facts"
import StillHaveQuestions from "@/components/pages/faq/still-have-questions"
import Topics from "@/components/pages/faq/topics"
import Cta from "@/components/pages/home/cta"
import PlanCta from "@/components/pages/pricing/plan-cta"

export const metadata: Metadata = getMetadata({
  ...SEO_DATA.faq,
  markdownPathname: true,
})

/** The review date and the assistant buttons, read through `font-geist-mono`. */
const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-geist-mono",
})

// One rhythm between sections, as in the design.
const SECTION_SPACING = "mt-24 md:mt-28 lg:mt-36 xl:mt-40"

const PAGE_URL = absoluteUrl(toCanonicalPathname(SEO_DATA.faq.pathname))
const SITE_URL = absoluteUrl("/")
const FAQ_ID = `${PAGE_URL}#faq`

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: SEO_DATA.faq.title,
      description: SEO_DATA.faq.description,
      dateModified: FAQ_HERO.updatedAt,
      isPartOf: { "@id": `${SITE_URL}#website` },
      publisher: { "@id": `${SITE_URL}#organization` },
      mainEntity: { "@id": FAQ_ID },
    },
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      mainEntity: FAQ_TOPICS.flatMap((topic) =>
        topic.questions.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faqAnswerText(answer),
          },
        }))
      ),
    },
  ],
}

function FaqPage() {
  return (
    <div
      className={cn(
        "font-inter [--section-max-width:80rem]",
        geistMono.variable
      )}
    >
      <BookADemoSchedulingProvider utmCampaign="faq">
        <Hero {...FAQ_HERO} />
        <KeyFacts className={SECTION_SPACING} />
        <Topics className={SECTION_SPACING} />
        <StillHaveQuestions className={SECTION_SPACING} />
        <Cta
          className={SECTION_SPACING}
          title={FAQ_CTA.title}
          description={FAQ_CTA.description}
        >
          {PRICING_CTA.plans.map((plan) => (
            <PlanCta
              key={plan.id}
              className="sm:w-auto"
              plan={plan}
              clickLocation="faq_cta"
            />
          ))}
        </Cta>
      </BookADemoSchedulingProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(jsonLd) }}
      />
    </div>
  )
}

export default FaqPage
