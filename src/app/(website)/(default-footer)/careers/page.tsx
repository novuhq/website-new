import { Metadata } from "next"
import { SEO_DATA } from "@/constants/seo-data"

import { getMetadata } from "@/lib/get-metadata"
import Contact from "@/components/pages/careers/contact"
import Hero from "@/components/pages/careers/hero"
import Team from "@/components/pages/careers/team"

export default function CareersPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Team />
      <Contact />
    </main>
  )
}

export const metadata: Metadata = getMetadata(SEO_DATA.careers)
