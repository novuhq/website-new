import { ROUTE } from "@/constants/routes"
import { ArrowUpRight } from "lucide-react"

import { Link } from "@/components/ui/link"

const LINKS = [
  { label: "Read the docs", href: ROUTE.docsOverview, clickText: "docs" },
  { label: "Talk to our team", href: ROUTE.contactUs, clickText: "talk_to_us" },
] as const

interface IFaqAsideProps {
  /** Analytics location of the page's FAQ, e.g. `pricing_faq`. */
  clickLocation?: string
}

/** Sits under a split FAQ's heading: where to go when the answer isn't here. */
function FaqAside({ clickLocation = "home_faq" }: IFaqAsideProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-base tracking-tighter text-gray-60">
        Didn’t find your answer?
      </p>
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {LINKS.map((link) => (
          <li key={link.clickText}>
            <Link
              className="group leading-none font-medium tracking-tight"
              href={link.href}
              variant="white"
              data-click-location={clickLocation}
              data-click-text={link.clickText}
            >
              {link.label}
              <ArrowUpRight
                className="size-4 text-gray-60 transition-[translate,color] duration-300 group-hover:text-foreground motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                strokeWidth={1.2}
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FaqAside
