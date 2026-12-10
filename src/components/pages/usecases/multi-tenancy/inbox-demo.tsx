"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import Image from "next/image"
import { INBOX_DEMO } from "@/data/pages/usecase-multi-tenancy"

import { cn } from "@/lib/utils"

// Mockup surfaces from the Figma Inbox illustration `82956-943`.
const SURFACE = {
  frame: "border-[#1f2026] bg-[#0a0a0c]",
  control: "border-[#24252c] bg-[#141519]",
  panel: "border-[#24252c] bg-[#131418]",
  raised: "bg-[#24252c]",
  divider: "bg-[#24252c]",
} as const

/**
 * The 736x373 Inbox mockup as live UI: a workspace switcher over a single
 * Inbox. Acme is active by default; picking Globex swaps the feed, so only
 * one tenant's notifications are on screen at a time.
 */
export function InboxDemo() {
  const { tenants, user } = INBOX_DEMO
  const [activeId, setActiveId] = useState(tenants[0].id)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const active = tenants.find((tenant) => tenant.id === activeId) ?? tenants[0]

  // Arrow keys move between workspaces, as in a tablist.
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + tenants.length) % tenants.length
    setActiveId(tenants[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className={cn("rounded-2xl border p-4 sm:p-5.75", SURFACE.frame)}>
      <div className="flex items-center justify-between gap-4">
        <div
          aria-label="Workspace"
          className={cn("flex rounded-lg border p-0.5", SURFACE.control)}
          role="tablist"
        >
          {tenants.map((tenant, index) => {
            const isActive = tenant.id === active.id

            return (
              <button
                key={tenant.id}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                aria-controls={`${baseId}-panel`}
                aria-selected={isActive}
                className={cn(
                  "h-6.5 w-21 rounded-md text-[13px] leading-none font-medium tracking-tighter transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60",
                  isActive
                    ? cn(SURFACE.raised, "text-white")
                    : "text-gray-50 hover:text-gray-80"
                )}
                id={`${baseId}-tab-${tenant.id}`}
                onClick={() => setActiveId(tenant.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                role="tab"
                tabIndex={isActive ? 0 : -1}
                type="button"
              >
                {tenant.name}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[13px] leading-none tracking-tighter text-gray-70">
            {user.name}
          </span>
          <span
            aria-hidden
            className={cn(
              "flex size-8 items-center justify-center rounded-full text-[11px] leading-none font-medium text-white",
              SURFACE.raised
            )}
          >
            {user.initials}
          </span>
        </div>
      </div>

      <div
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className={cn("mt-6 overflow-hidden rounded-xl border", SURFACE.panel)}
        id={`${baseId}-panel`}
        role="tabpanel"
      >
        <div className="flex h-13 items-center gap-2 px-3.75">
          <span
            className={cn(
              "flex size-5.5 items-center justify-center rounded-md",
              active.colorClassName
            )}
          >
            <Image alt="" aria-hidden className="size-3.5" src={active.mark} />
          </span>
          <span className="text-[15px] leading-[1.2] font-medium tracking-tighter text-white">
            {active.name}
          </span>
          <span className="ml-auto text-[13px] leading-[1.2] tracking-tighter text-gray-50">
            Inbox
          </span>
        </div>
        <div className={cn("h-px", SURFACE.divider)} />

        {/* Keyed by tenant so the feed fades in on each switch. */}
        <ul
          key={active.id}
          className="animate-in px-3.75 duration-300 fade-in-0 motion-reduce:animate-none"
          role="list"
        >
          {active.items.map((item, index) => (
            <li
              key={item.title}
              className={cn(
                "flex items-start gap-2.5 py-4",
                index > 0 && "border-t border-[#24252c]",
                index === active.items.length - 1 && "pb-3.75"
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "mt-1.75 size-1.5 shrink-0 rounded-full",
                  item.unread ? active.colorClassName : "bg-gray-20"
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-[1.4] font-medium tracking-tighter text-white">
                  {item.title}
                  {item.unread && <span className="sr-only"> (unread)</span>}
                </p>
                <p className="text-[13px] leading-[1.4] tracking-tighter text-gray-50">
                  {item.description}
                </p>
              </div>
              <span className="mt-0.5 shrink-0 text-xs leading-[1.4] tracking-tighter text-gray-50">
                {item.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
