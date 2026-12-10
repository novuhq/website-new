import Image from "next/image"
import type { IMultiTenancyCard } from "@/data/pages/usecase-multi-tenancy"

import { cn } from "@/lib/utils"

import {
  CONTAINER,
  DESCRIPTION,
  HEADING,
  SPLIT_HEADER,
  TitleLines,
} from "./shared"

interface ICardGridProps {
  id: string
  titleLines: string[]
  description: string
  cards: IMultiTenancyCard[]
  /** Space between the header and the cards, from Figma. */
  gridOffsetClassName: string
}

/**
 * Four 302px cards under a split header, shared by "One notification
 * infrastructure" `82956-903` and "Built for applications" `82957-1028`.
 * Card titles sit on a common baseline 129px into the card, so one- and
 * two-line titles line up across the row.
 */
export function CardGrid({
  id,
  titleLines,
  description,
  cards,
  gridOffsetClassName,
}: ICardGridProps) {
  return (
    <section aria-labelledby={`multi-tenancy-${id}-title`}>
      <div className={CONTAINER}>
        <div className={SPLIT_HEADER}>
          <h2
            id={`multi-tenancy-${id}-title`}
            className={cn(HEADING, "lg:max-w-190")}
          >
            <TitleLines lines={titleLines} />
          </h2>
          <p className={cn(DESCRIPTION, "lg:max-w-105 lg:pt-1.5")}>
            {description}
          </p>
        </div>

        <ul
          className={cn(
            "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6",
            gridOffsetClassName
          )}
          role="list"
        >
          {cards.map((card) => (
            <li
              key={card.title}
              className="flex flex-col rounded-lg bg-card-surface p-6"
            >
              <Image alt="" aria-hidden className="size-6" src={card.icon} />
              <h3 className="mt-8 text-xl leading-[1.25] font-medium tracking-tighter text-white lg:mt-13.75 lg:flex lg:min-h-12.5 lg:items-end">
                {card.title}
              </h3>
              <p className="mt-2.5 text-base leading-normal tracking-tighter text-gray-60">
                {card.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
