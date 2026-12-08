import type { ComponentType, SVGProps } from "react"
import ChannelChat from "@/svgs/pages/pricing/workflow-run/channel-chat.inline.svg"
import ChannelDelay from "@/svgs/pages/pricing/workflow-run/channel-delay.inline.svg"
import ChannelDigest from "@/svgs/pages/pricing/workflow-run/channel-digest.inline.svg"
import ChannelEmail from "@/svgs/pages/pricing/workflow-run/channel-email.inline.svg"
import ChannelInApp from "@/svgs/pages/pricing/workflow-run/channel-in-app.inline.svg"
import ChannelPush from "@/svgs/pages/pricing/workflow-run/channel-push.inline.svg"
import ChannelSms from "@/svgs/pages/pricing/workflow-run/channel-sms.inline.svg"
import ChannelTrigger from "@/svgs/pages/pricing/workflow-run/channel-trigger.inline.svg"
import Connector1 from "@/svgs/pages/pricing/workflow-run/connector-1.inline.svg"
import Connector2 from "@/svgs/pages/pricing/workflow-run/connector-2.inline.svg"
import Connector3 from "@/svgs/pages/pricing/workflow-run/connector-3.inline.svg"
import Connector4 from "@/svgs/pages/pricing/workflow-run/connector-4.inline.svg"
import Connector5 from "@/svgs/pages/pricing/workflow-run/connector-5.inline.svg"
import Connector6 from "@/svgs/pages/pricing/workflow-run/connector-6.inline.svg"
import Connector7 from "@/svgs/pages/pricing/workflow-run/connector-7.inline.svg"

import type { TWorkflowRunChannel } from "./types"

type TSvgIcon = ComponentType<SVGProps<SVGSVGElement>>

export const CHANNEL_ICONS: Record<TWorkflowRunChannel, TSvgIcon> = {
  trigger: ChannelTrigger,
  "in-app": ChannelInApp,
  email: ChannelEmail,
  delay: ChannelDelay,
  push: ChannelPush,
  sms: ChannelSms,
  digest: ChannelDigest,
  chat: ChannelChat,
}

/**
 * Each exported connector blends from one channel's color into the next, so
 * they're keyed by the pair they join rather than by position.
 */
export const CONNECTORS: Partial<
  Record<`${TWorkflowRunChannel}:${TWorkflowRunChannel}`, TSvgIcon>
> = {
  "trigger:in-app": Connector1,
  "in-app:email": Connector2,
  "email:delay": Connector3,
  "delay:push": Connector4,
  "push:sms": Connector5,
  "sms:digest": Connector6,
  "digest:chat": Connector7,
}
