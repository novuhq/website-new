import type { ComponentProps, ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { CELL_PADDING, GLOW_CELL } from "./constants"

/**
 * A panel cell: icon beside the copy on small screens, on top from lg.
 * `media` takes the icon's place and always sits above the copy.
 */
export function IconCell({
  className,
  description,
  icon: Icon,
  media,
  title,
  ...props
}: Omit<ComponentProps<"li">, "title"> & {
  description: string
  icon: LucideIcon
  media?: ReactNode
  title: string
}) {
  return (
    <li
      className={cn(
        "group flex border-gray-20 lg:flex-col lg:gap-6",
        media ? "flex-col gap-6" : "gap-4",
        GLOW_CELL,
        CELL_PADDING,
        className
      )}
      {...props}
    >
      {media ?? (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-gray-20 bg-background text-gray-60 transition-colors duration-300 group-hover:border-gray-30 group-hover:text-foreground">
          <Icon className="size-4" strokeWidth={1.2} aria-hidden />
        </span>
      )}
      <div>
        <h3 className="text-lg leading-snug font-medium tracking-[-0.01em] text-foreground md:text-xl">
          {title}
        </h3>
        <p className="mt-1 text-[0.9375rem]/snug tracking-tighter text-pretty text-gray-60 md:text-base/snug">
          {description}
        </p>
      </div>
    </li>
  )
}
