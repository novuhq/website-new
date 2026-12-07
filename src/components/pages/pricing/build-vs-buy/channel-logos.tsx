import EmailBadge from "@/svgs/pages/pricing/build-vs-buy/channel-email.inline.svg"
import IMessageGlyph from "@/svgs/pages/pricing/build-vs-buy/channel-imessage-glyph.inline.svg"
import IMessageShape from "@/svgs/pages/pricing/build-vs-buy/channel-imessage-shape.inline.svg"
import SlackBadge from "@/svgs/pages/pricing/build-vs-buy/channel-slack.inline.svg"
import TelegramBadge from "@/svgs/pages/pricing/build-vs-buy/channel-telegram.inline.svg"
import WhatsAppGlyph from "@/svgs/pages/pricing/build-vs-buy/channel-whatsapp-glyph.inline.svg"
import WhatsAppShape from "@/svgs/pages/pricing/build-vs-buy/channel-whatsapp-shape.inline.svg"

import { cn } from "@/lib/utils"

// Badges overlap by 5.4px (an 18px badge every 12.6px). Two of them carry a
// soft lift so the overlap reads; the rest bake it into the exported art.
const BADGE = "absolute top-0 size-4.5"
const BADGE_LIFT = "drop-shadow-[0_0.643px_1.607px_rgba(13,0,28,0.65)]"

/**
 * The channel marks after "Built in, for every channel", composed exactly as
 * in Figma. Decorative: the copy already says it.
 */
function ChannelLogos({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative block h-4.5 w-[68.4px] shrink-0", className)}
      aria-hidden
    >
      <span className={cn(BADGE, "left-0")}>
        {/* The exported art includes its shadow, so it overhangs the badge. */}
        <span className="absolute inset-[-14.28%_-17.86%_-21.43%_-17.86%]">
          <TelegramBadge className="block" />
        </span>
      </span>
      <span className={cn(BADGE, BADGE_LIFT, "left-[12.6px]")}>
        <WhatsAppShape className="absolute top-0 left-0" />
        <span className="absolute top-[calc(50%+0.09px)] left-[calc(50%+0.09px)] size-[9.786px] -translate-1/2 overflow-hidden">
          <WhatsAppGlyph className="absolute top-[4.12%] left-[5.7%]" />
        </span>
      </span>
      <span className={cn(BADGE, "left-[25.2px]")}>
        <SlackBadge className="absolute top-0 left-0" />
      </span>
      <span className={cn(BADGE, "left-[37.8px]")}>
        <span className="absolute inset-[-14.51%_-17.86%_-21.21%_-17.86%]">
          <EmailBadge className="block" />
        </span>
      </span>
      <span className={cn(BADGE, BADGE_LIFT, "left-[50.4px]")}>
        <IMessageShape className="absolute top-0 left-0" />
        <span className="absolute top-1/2 left-1/2 size-[8.4px] -translate-1/2 overflow-hidden">
          <IMessageGlyph className="absolute top-[-181.19%] left-[-204.21%]" />
        </span>
      </span>
    </span>
  )
}

export default ChannelLogos
