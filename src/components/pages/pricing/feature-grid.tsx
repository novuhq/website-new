import type { ComponentType, ReactNode, SVGProps } from "react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"

export interface IFeatureGridItem {
  title: string
  description: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  /** Sits after the title, e.g. brand marks. */
  titleSuffix?: ReactNode
}

interface IFeatureGridProps {
  className?: string
  /** Color of the 20px line icons; they brighten on hover. */
  iconClassName?: string
  items: readonly IFeatureGridItem[]
}

/**
 * Five-up grid of small features: a line icon, a title and one short line.
 * Used by "Everything included" on /pricing and "Key facts" on /faq.
 */
function FeatureGrid({
  className,
  iconClassName = "text-gray-60",
  items,
}: IFeatureGridProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
        className
      )}
    >
      {items.map(({ title, description, Icon, titleSuffix }, index) => (
        <li
          key={title}
          className="py-6 pr-4 lg:px-6 lg:py-7 lg:[&:nth-child(5n+1)]:pl-0"
        >
          <Reveal
            className="group flex flex-col gap-4"
            delay={(index % 5) * 60}
          >
            <Icon
              className={cn(
                "size-5 transition-colors duration-300 group-hover:text-foreground",
                iconClassName
              )}
              strokeWidth={1.2}
              aria-hidden
            />
            <div className="flex flex-col gap-1.5">
              <h3 className="flex flex-wrap items-center gap-2 text-sm font-medium tracking-[-0.01em] text-foreground">
                {title}
                {titleSuffix}
              </h3>
              <p className="text-[0.8125rem] leading-normal text-gray-60">
                {description}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

export default FeatureGrid
