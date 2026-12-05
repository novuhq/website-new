"use client"

import Image from "next/image"
import emailIcon from "@/svgs/pages/connect/channels/email.svg"
import imessageIcon from "@/svgs/pages/connect/channels/imessage.svg"
import slackIcon from "@/svgs/pages/connect/channels/slack.svg"
import telegramIcon from "@/svgs/pages/connect/channels/telegram.svg"
import whatsappIcon from "@/svgs/pages/connect/channels/whatsapp.svg"
import { motion, useReducedMotion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"

// Same marks as the home hero cluster. Left sits on top, like a fanned hand.
// iMessage's mark is a rounded square, so it reads a step smaller.
const CHANNELS = [
  { key: "telegram", icon: telegramIcon, isCompact: false },
  { key: "whatsapp", icon: whatsappIcon, isCompact: false },
  { key: "slack", icon: slackIcon, isCompact: false },
  { key: "email", icon: emailIcon, isCompact: false },
  { key: "imessage", icon: imessageIcon, isCompact: true },
] as const

const Z_INDEX = ["z-5", "z-4", "z-3", "z-2", "z-1"]

const SIZES = {
  // 60px badges, 20px overlap, 32px marks (28px for iMessage) from `lg`.
  lg: {
    badge:
      "size-12 border-[1.5px] shadow-[0_2px_5px_rgba(13,0,28,0.65)] lg:size-15",
    overlap: "-ml-2.5 lg:-ml-5",
    icon: "size-6 lg:size-8",
    compactIcon: "size-5 lg:size-7",
  },
  // The same cluster at 0.3x, inline after a feature label.
  sm: {
    badge: "size-4.5 border-[0.5px] shadow-[0_0.5px_1.5px_rgba(13,0,28,0.65)]",
    overlap: "-ml-[5.4px]",
    icon: "size-[9.6px]",
    compactIcon: "size-[8.4px]",
  },
} as const

// The badges fan out from the middle one and settle back on a soft spring.
const SPREAD_PX = 5
const fan: Variants = {
  rest: { x: 0 },
  open: (offset: number) => ({ x: offset * SPREAD_PX }),
}
const SPRING = { type: "spring", stiffness: 320, damping: 22, mass: 0.6 }

interface IChannelBadgesProps {
  className?: string
  size?: keyof typeof SIZES
}

/** Overlapping channel marks. Decorative: nearby copy names the channels. */
function ChannelBadges({ className, size = "lg" }: IChannelBadgesProps) {
  const prefersReducedMotion = useReducedMotion()
  const isInteractive = size === "lg" && !prefersReducedMotion
  const styles = SIZES[size]
  const middle = (CHANNELS.length - 1) / 2

  return (
    <motion.span
      className={cn("flex w-fit", className)}
      initial="rest"
      animate="rest"
      whileHover={isInteractive ? "open" : undefined}
      aria-hidden
    >
      {CHANNELS.map(({ key, icon, isCompact }, index) => (
        <motion.span
          key={key}
          className={cn(
            "group relative flex shrink-0",
            index > 0 && styles.overlap,
            Z_INDEX[index]
          )}
          custom={index - middle}
          variants={isInteractive ? fan : undefined}
          transition={SPRING}
        >
          <span
            className={cn(
              "flex items-center justify-center rounded-full border-gray-20 bg-[#05050B]",
              styles.badge,
              isInteractive &&
                "transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
            )}
          >
            <Image
              className={cn(
                "object-contain",
                isCompact ? styles.compactIcon : styles.icon
              )}
              src={icon}
              alt=""
              loading="eager"
            />
          </span>
        </motion.span>
      ))}
    </motion.span>
  )
}

export default ChannelBadges
