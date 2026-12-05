"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react"
import Image, { type StaticImageData } from "next/image"
import NextLink from "next/link"
import { ROUTE } from "@/constants/routes"
import derivLogo from "@/images/pages/home/featured-customers/deriv.svg"
import eburyLogo from "@/images/pages/home/featured-customers/ebury.svg"
import tenderdLogo from "@/images/pages/home/featured-customers/tenderd.svg"
import unifiedLogo from "@/images/pages/home/featured-customers/unified.svg"
import veritextLogo from "@/images/pages/home/featured-customers/veritext.svg"
import vitruviLogo from "@/images/pages/home/featured-customers/vitruvi.svg"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"

import MagicBento from "../magic-bento"
import { StatValue } from "../stat-value"

import "@/styles/featured-customers.css"

type CustomerLogo =
  | "deriv"
  | "ebury"
  | "tenderd"
  | "unified"
  | "veritext"
  | "vitruvi"

interface IFeaturedCustomerTestimonial {
  authorName: string
  authorPosition: string
  company: string
  href: string
  logo: CustomerLogo
  outcome: string
  quote: string
}

interface IFeaturedCustomersSignUpCard {
  description: string
  href: (typeof ROUTE)[string]
  linkDescription: string
  linkText: string
  title: string
}

interface IFeaturedCustomersProps {
  caseStudyLinkText: string
  className?: string
  items: IFeaturedCustomerTestimonial[]
  linkText: string
  nextLabel: string
  previousLabel: string
  signUpCard: IFeaturedCustomersSignUpCard
  title: string
}

const CUSTOMER_LOGOS: Record<
  CustomerLogo,
  { className: string; image: StaticImageData }
> = {
  unified: { image: unifiedLogo, className: "h-7 w-25.5" },
  ebury: { image: eburyLogo, className: "h-5 w-14.25" },
  tenderd: { image: tenderdLogo, className: "h-4 w-34.5" },
  deriv: { image: derivLogo, className: "h-7 w-21.5" },
  vitruvi: { image: vitruviLogo, className: "h-6 w-19.25" },
  veritext: { image: veritextLogo, className: "h-7 w-23.75" },
}

const CARD_GAP_PX = 16

/** Counts up a leading number ("90%+ of …") like the enterprise stats. */
function Outcome({ text }: { text: string }) {
  const match = text.match(/^(\d+)([\s\S]*)$/)

  if (!match) return text

  return (
    <>
      <StatValue value={Number(match[1])} />
      {match[2]}
    </>
  )
}

function CarouselButton({
  direction,
  disabled,
  label,
  onClick,
}: {
  direction: "previous" | "next"
  disabled: boolean
  label: string
  onClick: () => void
}) {
  const Icon = direction === "next" ? ChevronRight : ChevronLeft

  return (
    <button
      type="button"
      className="flex size-11 items-center justify-center rounded-full border border-gray-20 text-gray-80 transition-[color,border-color,opacity,scale] duration-300 ease-out hover:border-gray-30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:duration-100 disabled:pointer-events-none disabled:opacity-40 motion-safe:active:scale-95"
      aria-label={label}
      aria-controls="featured-customers-list"
      disabled={disabled}
      onClick={onClick}
    >
      <Icon className="size-4" strokeWidth={1.2} aria-hidden />
    </button>
  )
}

/**
 * Closing slot in the row: the same card anatomy as a customer story, left
 * blank. A skeleton wordmark stands in for the logo and the panel is a dashed
 * outline, so it reads as the next card waiting to be filled.
 */
function SignUpCard({
  card,
  index,
}: {
  card: IFeaturedCustomersSignUpCard
  index: number
}) {
  return (
    <li
      className="featured-customer-card magic-bento-card group relative flex w-[min(20rem,calc(100vw-3.5rem))] shrink-0 snap-start flex-col rounded-2xl border p-1 sm:w-88"
      style={{ "--card-index": index } as CSSProperties}
    >
      <div className="flex flex-1 flex-col gap-10 rounded-xl border border-dashed border-gray-20 p-5 transition-colors duration-300 group-hover:border-gray-30 sm:gap-12 sm:p-7">
        <div
          className="featured-customer-reveal flex h-7 items-center gap-2.5"
          style={{ "--reveal-step": 0 } as CSSProperties}
          aria-hidden
        >
          <span className="size-7 rounded-md border border-gray-20 bg-foreground/3 transition-colors duration-300 group-hover:border-gray-30 group-hover:bg-foreground/5" />
          <span className="h-2 w-18 rounded-full bg-gray-20 transition-colors duration-300 group-hover:bg-gray-30" />
        </div>

        <div
          className="featured-customer-reveal flex flex-col gap-4"
          style={{ "--reveal-step": 1 } as CSSProperties}
        >
          <p className="text-xl leading-tight font-normal tracking-tight text-balance text-foreground sm:text-2xl">
            {card.title}
          </p>
          <p className="text-base leading-normal font-normal tracking-tighter text-gray-60">
            {card.description}
          </p>
        </div>
      </div>

      <div
        className="featured-customer-reveal flex items-center justify-between gap-4 py-4 pr-4 pl-5 sm:pl-7"
        style={{ "--reveal-step": 2 } as CSSProperties}
      >
        <p className="flex min-w-0 flex-col text-sm leading-normal tracking-tighter">
          <span className="font-medium text-foreground">{card.linkText}</span>
          <span className="text-gray-60">{card.linkDescription}</span>
        </p>

        <NextLink
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-gray-80 transition-colors duration-300 group-hover:bg-foreground/10 group-hover:text-foreground after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-foreground"
          href={card.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={card.linkText}
          data-click-location="featured_customers"
          data-click-text="start_for_free"
        >
          <ChevronRight
            className="size-4 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5"
            strokeWidth={1.2}
            aria-hidden
          />
        </NextLink>
      </div>
    </li>
  )
}

function FeaturedCustomers({
  className,
  title,
  linkText,
  caseStudyLinkText,
  previousLabel,
  nextLabel,
  signUpCard,
  items,
}: IFeaturedCustomersProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const reveal = useBelowFoldEntrance(listRef, { amount: 0.25 })
  const prefersReducedMotion = useReducedMotion()
  const [isAtStart, setIsAtStart] = useState(true)
  const [isAtEnd, setIsAtEnd] = useState(false)

  const updateEdges = useCallback(() => {
    const list = listRef.current
    if (!list) return

    const maxScroll = list.scrollWidth - list.clientWidth
    setIsAtStart(list.scrollLeft <= 1)
    setIsAtEnd(list.scrollLeft >= maxScroll - 1)
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    updateEdges()
    list.addEventListener("scroll", updateEdges, { passive: true })
    const resizeObserver = new ResizeObserver(updateEdges)
    resizeObserver.observe(list)

    return () => {
      list.removeEventListener("scroll", updateEdges)
      resizeObserver.disconnect()
    }
  }, [updateEdges])

  const scrollByCard = (direction: 1 | -1) => {
    const list = listRef.current
    const card = list?.firstElementChild
    if (!list || !(card instanceof HTMLElement)) return

    list.scrollBy({
      left: direction * (card.offsetWidth + CARD_GAP_PX),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <section
      className={cn(
        "featured-customers mt-24 font-inter md:mt-28 lg:mt-32 xl:mt-55",
        className
      )}
      aria-labelledby="featured-customers-heading"
    >
      <div className="mx-auto w-full max-w-3xl px-5 md:px-8 lg:max-w-336">
        <header className="flex flex-col items-start justify-between gap-6 md:flex-row md:gap-12">
          <h2
            id="featured-customers-heading"
            className="max-w-134.5 text-[2rem] leading-[1.125] font-normal tracking-plus-tight text-balance text-foreground md:text-5xl"
          >
            {title}
          </h2>
          <div className="flex shrink-0 items-center gap-4 md:mb-3 md:self-end">
            <div className="hidden items-center gap-2 md:flex">
              <CarouselButton
                direction="previous"
                label={previousLabel}
                disabled={isAtStart}
                onClick={() => scrollByCard(-1)}
              />
              <CarouselButton
                direction="next"
                label={nextLabel}
                disabled={isAtEnd}
                onClick={() => scrollByCard(1)}
              />
            </div>
            <Button
              asChild
              className="h-10.5 shrink-0 px-5 text-base leading-none tracking-tight normal-case"
              size="none"
            >
              <Link href={ROUTE.customers} size="none" variant="clean">
                {linkText}
              </Link>
            </Button>
          </div>
        </header>
      </div>

      {/* Full-bleed row: cards align to the header's content column (same
          widths as above) and fade out in the gutters */}
      <MagicBento
        className="relative mt-10 border-y border-gray-12 py-6 [--gutter:max(1.25rem,calc((100%-48rem)/2+1.25rem))] md:mt-12 md:py-8 md:[--gutter:max(2rem,calc((100%-48rem)/2+2rem))] lg:[--gutter:max(2rem,calc((100%-84rem)/2+2rem))]"
        particles={false}
        spotlight={false}
      >
        <ul
          ref={listRef}
          id="featured-customers-list"
          className="scrollbar-hidden flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter)"
          aria-label={title}
          data-reveal={reveal === "static" ? undefined : reveal}
        >
          {items.map((item, index) => {
            const logo = CUSTOMER_LOGOS[item.logo]

            return (
              <li
                className="featured-customer-card magic-bento-card group relative flex w-[min(20rem,calc(100vw-3.5rem))] shrink-0 snap-start flex-col rounded-2xl border p-1 sm:w-88"
                key={item.company}
                style={{ "--card-index": index } as CSSProperties}
              >
                <div className="featured-customer-panel magic-bento-card flex flex-1 flex-col gap-10 rounded-xl border p-5 sm:gap-12 sm:p-7">
                  <div
                    className="featured-customer-reveal flex h-7 items-center"
                    style={{ "--reveal-step": 0 } as CSSProperties}
                  >
                    <Image
                      src={logo.image}
                      alt={item.company}
                      className={cn(
                        "object-contain object-left",
                        logo.className
                      )}
                    />
                  </div>

                  <div
                    className="featured-customer-reveal flex flex-col gap-4"
                    style={{ "--reveal-step": 1 } as CSSProperties}
                  >
                    <p className="text-xl leading-tight font-normal tracking-tight text-balance text-foreground sm:text-2xl">
                      <Outcome text={item.outcome} />
                    </p>
                    <blockquote className="text-base leading-normal font-normal tracking-tighter text-gray-60">
                      “{item.quote}”
                    </blockquote>
                  </div>
                </div>

                <div
                  className="featured-customer-reveal flex items-center justify-between gap-4 py-4 pr-4 pl-5 sm:pl-7"
                  style={{ "--reveal-step": 2 } as CSSProperties}
                >
                  <p className="flex min-w-0 flex-col text-sm leading-normal tracking-tighter">
                    <span className="font-medium text-foreground">
                      {item.authorName}
                    </span>
                    <span className="text-gray-60">
                      {item.authorPosition}, {item.company}
                    </span>
                  </p>

                  <Link
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-gray-80 transition-colors duration-300 group-hover:bg-foreground/10 group-hover:text-foreground after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-foreground"
                    href={item.href}
                    size="none"
                    variant="clean"
                    aria-label={`${caseStudyLinkText}: ${item.company}`}
                    data-click-location="featured_customers"
                    data-click-text={`read_${item.logo}_case_study`}
                  >
                    <ChevronRight
                      className="size-4 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5"
                      strokeWidth={1.2}
                      aria-hidden
                    />
                  </Link>
                </div>
              </li>
            )
          })}

          <SignUpCard card={signUpCard} index={items.length} />
        </ul>

        <div
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 w-(--gutter) bg-linear-to-r from-background via-background/80 via-35% to-transparent transition-opacity duration-300",
            isAtStart && "opacity-0"
          )}
          aria-hidden
        />
        <div
          className={cn(
            "pointer-events-none absolute inset-y-0 right-0 w-(--gutter) bg-linear-to-l from-background via-background/80 via-35% to-transparent transition-opacity duration-300",
            isAtEnd && "opacity-0"
          )}
          aria-hidden
        />
      </MagicBento>
    </section>
  )
}

export default FeaturedCustomers
