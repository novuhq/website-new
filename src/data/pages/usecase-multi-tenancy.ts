import type { StaticImageData } from "next/image"
import { ROUTE } from "@/constants/routes"
import brandingIllustration from "@/images/pages/usecases/multi-tenancy/branding-illustration.jpg"
import heroIllustrationDesktop from "@/images/pages/usecases/multi-tenancy/hero-illustration-desktop.jpg"
import heroIllustrationMobile from "@/images/pages/usecases/multi-tenancy/hero-illustration-mobile.jpg"
import monitoringIllustration from "@/images/pages/usecases/multi-tenancy/monitoring-illustration.jpg"
import preferencesIllustration from "@/images/pages/usecases/multi-tenancy/preferences-illustration.jpg"
import providersIllustration from "@/images/pages/usecases/multi-tenancy/providers-illustration.jpg"
import apiPersonalizeIcon from "@/svgs/pages/usecases/multi-tenancy/api-personalize.svg"
import apiPreferencesIcon from "@/svgs/pages/usecases/multi-tenancy/api-preferences.svg"
import apiRouteIcon from "@/svgs/pages/usecases/multi-tenancy/api-route.svg"
import apiScopeIcon from "@/svgs/pages/usecases/multi-tenancy/api-scope.svg"
import builtForB2bSaasIcon from "@/svgs/pages/usecases/multi-tenancy/built-for-b2b-saas.svg"
import builtForEnterpriseIcon from "@/svgs/pages/usecases/multi-tenancy/built-for-enterprise.svg"
import builtForMarketplacesIcon from "@/svgs/pages/usecases/multi-tenancy/built-for-marketplaces.svg"
import builtForWhiteLabelIcon from "@/svgs/pages/usecases/multi-tenancy/built-for-white-label.svg"
import introCentralizedManagementIcon from "@/svgs/pages/usecases/multi-tenancy/intro-centralized-management.svg"
import introSharedWorkflowsIcon from "@/svgs/pages/usecases/multi-tenancy/intro-shared-workflows.svg"
import introSubscriberIdentityIcon from "@/svgs/pages/usecases/multi-tenancy/intro-subscriber-identity.svg"
import introTenantConfigurationIcon from "@/svgs/pages/usecases/multi-tenancy/intro-tenant-configuration.svg"
import providersBringYourOwnIcon from "@/svgs/pages/usecases/multi-tenancy/providers-bring-your-own.svg"
import providersRoutingRulesIcon from "@/svgs/pages/usecases/multi-tenancy/providers-routing-rules.svg"
import tenantAcmeMark from "@/svgs/pages/usecases/multi-tenancy/tenant-acme.svg"
import tenantGlobexMark from "@/svgs/pages/usecases/multi-tenancy/tenant-globex.svg"

/**
 * /usecases/multi-tenant-notifications/. Figma frame `82955-864` (desktop
 * 1920). Figma has no mobile frames for this page; the layout follows the
 * multi-channel use case page.
 *
 * The section illustrations are flattened 2x exports of the Figma mockups
 * (inbox `82956-943`, preferences `82956-997`, branding `82956-1044`,
 * providers `82957-908`, monitoring `82957-1066`).
 *
 * A `[text](url)` mark in FAQ copy renders as a link; the FAQ structured data
 * gets the same text without the mark.
 */

export const MULTI_TENANCY_SLUG = "multi-tenant-notifications"

export const MULTI_TENANCY_METADATA = {
  title: "Multi-tenant notification infrastructure | Novu",
  socialTitle: "Multi-tenant notification infrastructure for your application",
  description:
    "Give every customer their own notification experience. Manage tenant-specific Inbox feeds, preferences, branding, and delivery providers from a single Novu project.",
}

export interface IMultiTenancyAction {
  label: string
  href: string
  clickText: string
}

export interface IMultiTenancyCard {
  icon: StaticImageData
  title: string
  description: string
}

export interface IMultiTenancyRow {
  icon: StaticImageData
  title: string
  description: string
}

export interface IMultiTenancyIllustration {
  src: StaticImageData
  alt: string
  caption?: string
}

export interface IMultiTenancyInboxItem {
  title: string
  description: string
  time: string
  unread: boolean
}

export interface IMultiTenancyTenant {
  id: string
  name: string
  mark: StaticImageData
  /** Tailwind background class for the tenant mark and unread dots. */
  colorClassName: string
  items: IMultiTenancyInboxItem[]
}

export interface IMultiTenancyFeature {
  id: string
  titleLines: string[]
  description: string
  /** Which side the illustration sits on from lg. */
  illustrationSide: "left" | "right"
  /** A static mockup; omit when the section renders an interactive one. */
  illustration?: IMultiTenancyIllustration
  /** Caption for an interactive illustration. */
  caption?: string
  action?: IMultiTenancyAction
  rows?: IMultiTenancyRow[]
}

const SIGN_UP_ACTION = {
  label: "Start building for free",
  href: String(ROUTE.dashboardV2SignUp),
  clickText: "start_building_for_free",
} satisfies IMultiTenancyAction

const MULTI_TENANCY_DOCS = "https://docs.novu.co/platform/concepts/tenants"

// Hero `82955-907`. The artwork plate is `hero-illustration` `82955-924`;
// the "One Novu project" pill `82955-1374` stays live text over it. Phones
// get a vertical recomposition of the same layers (app, sphere, tenants).
export const HERO = {
  titleLines: [
    "Multi-tenant notification",
    "infrastructure for your application",
  ],
  description:
    "Give every customer their own notification experience. Manage tenant-specific Inbox feeds, preferences, branding, and delivery providers from a single Novu project.",
  primaryAction: SIGN_UP_ACTION,
  secondaryAction: {
    label: "Book a demo",
    href: String(ROUTE.bookADemo),
    clickText: "book_a_demo",
  },
  pill: "One Novu project",
  illustration: {
    src: heroIllustrationDesktop,
    mobile: heroIllustrationMobile,
    alt: "Your application calls trigger({ tenant }), and one Novu project delivers to each tenant: Acme gets a task assigned in the in-app Inbox, Globex an invoice paid email via SendGrid, and Kite a deploy finished SMS via Twilio.",
  },
} satisfies {
  titleLines: string[]
  description: string
  primaryAction: IMultiTenancyAction
  secondaryAction: IMultiTenancyAction
  pill: string
  illustration: IMultiTenancyIllustration & { mobile: StaticImageData }
}

// "One notification infrastructure. Every customer." `82956-903`.
export const INTRO = {
  titleLines: ["One notification infrastructure.", "Every customer."],
  description:
    "Your customers share your application, but their communication requirements differ. Give each organization its own notification experience without maintaining separate notification systems.",
  cards: [
    {
      icon: introSharedWorkflowsIcon,
      title: "Shared workflows",
      description:
        "Define your notification logic once and reuse it across customer organizations.",
    },
    {
      icon: introSubscriberIdentityIcon,
      title: "One subscriber identity",
      description:
        "Support users who belong to multiple workspaces without duplicating subscriber records.",
    },
    {
      icon: introTenantConfigurationIcon,
      title: "Tenant-specific configuration",
      description:
        "Use Novu Contexts to scope notifications and adapt delivery to each organization.",
    },
    {
      icon: introCentralizedManagementIcon,
      title: "Centralized management",
      description:
        "Manage workflows, content, and delivery integrations from one dashboard.",
    },
  ],
} satisfies {
  titleLines: string[]
  description: string
  cards: IMultiTenancyCard[]
}

// Inbox mockup `82956-943`. Acme is the active workspace by default.
export const INBOX_DEMO = {
  user: { name: "Alex", initials: "AL" },
  tenants: [
    {
      id: "acme",
      name: "Acme",
      mark: tenantAcmeMark,
      colorClassName: "bg-[#7d52f4]",
      items: [
        {
          title: "Task assigned",
          description: "Review API documentation",
          time: "2m",
          unread: true,
        },
        {
          title: "Project updated",
          description: "Q4 launch plan moved to Review",
          time: "1h",
          unread: true,
        },
        {
          title: "Comment added",
          description: "Sam replied on Pricing page",
          time: "3h",
          unread: false,
        },
      ],
    },
    {
      id: "globex",
      name: "Globex",
      mark: tenantGlobexMark,
      colorClassName: "bg-[#f17b2c]",
      items: [
        {
          title: "Invoice paid",
          description: "Invoice #2041 was paid",
          time: "5m",
          unread: true,
        },
        {
          title: "New team member",
          description: "Priya joined Globex",
          time: "2h",
          unread: false,
        },
        {
          title: "Task assigned",
          description: "Update onboarding flow",
          time: "1d",
          unread: false,
        },
      ],
    },
  ],
} satisfies {
  user: { name: string; initials: string }
  tenants: IMultiTenancyTenant[]
}

// The four split sections, `82956-942` to `82957-907`.
export const FEATURES = [
  {
    id: "inbox",
    titleLines: ["Give every", "workspace its own", "notification Inbox"],
    description:
      "Show users the notifications that belong to their active organization. When they switch workspaces, their Inbox updates to reflect the new tenant context.",
    illustrationSide: "right",
    // Rendered live by `InboxDemo`: one Inbox at a time, switched by the
    // workspace tabs.
    caption: "Same user. Two workspaces. Separate notification feeds.",
    action: {
      label: "Explore tenant-scoped Inboxes",
      href: "https://docs.novu.co/platform/inbox/advanced-features/multi-tenancy",
      clickText: "explore_tenant_scoped_inboxes",
    },
  },
  {
    id: "preferences",
    titleLines: ["Notification", "preferences that", "follow the workspace"],
    description:
      "A user might want email notifications from one organization and only in-app notifications from another. Let users manage their preferences independently for each tenant.",
    illustrationSide: "left",
    illustration: {
      src: preferencesIllustration,
      alt: "Acme preferences have in-app and email on for Task assigned and Invoice paid. Globex preferences have in-app on and email off for both.",
      caption:
        "Novu applies the relevant subscriber and tenant preferences during workflow execution.",
    },
    action: {
      label: "Explore notification preferences",
      href: "https://docs.novu.co/platform/concepts/preferences",
      clickText: "explore_notification_preferences",
    },
  },
  {
    id: "branding",
    titleLines: ["Your customers’ brands.", "Your shared templates."],
    description:
      "Personalize notifications with each organization’s logo, name, links, and content. Use tenant data in your templates and workflows to deliver branded experiences without maintaining a separate template for every customer.",
    illustrationSide: "right",
    illustration: {
      src: brandingIllustration,
      alt: "The same New task assigned email rendered twice: once with the Acme logo and a purple View task button, once with the Globex logo and an orange button.",
      caption:
        "One notification template, personalized for different organizations.",
    },
    action: {
      label: "Explore content personalization",
      href: "https://docs.novu.co/platform/workflow/add-notification-content/personalize-content",
      clickText: "explore_content_personalization",
    },
  },
  {
    id: "providers",
    titleLines: [
      "Route notifications",
      "through each customer’s",
      "own provider",
    ],
    description:
      "Connect multiple email and SMS provider accounts and use integration conditions to select the right one for each tenant. Give customers control over their sending domains, sender identities, and provider accounts.",
    illustrationSide: "right",
    illustration: {
      src: providersIllustration,
      alt: "An email step passes through integration conditions: tenant acme sends through SendGrid, tenant globex through Amazon SES, and every other tenant through the primary integration.",
    },
    rows: [
      {
        icon: providersBringYourOwnIcon,
        title: "Bring your own providers.",
        description: "Connect customer-owned email and SMS provider accounts.",
      },
      {
        icon: providersRoutingRulesIcon,
        title: "Configure routing rules.",
        description:
          "Select integrations based on the tenant associated with each notification.",
      },
    ],
  },
] satisfies IMultiTenancyFeature[]

// "Multi-tenancy with a single API integration" `82957-990`.
export const API = {
  titleLines: ["Multi-tenancy with a single", "API integration"],
  description:
    "Pass a tenant context when triggering a workflow. Novu uses that context to scope notifications, apply preferences, personalize content, and evaluate your configured routing rules.",
  steps: [
    {
      icon: apiScopeIcon,
      title: "Scope notifications",
      description: "Inbox feeds by subscriber and tenant",
    },
    {
      icon: apiPreferencesIcon,
      title: "Apply preferences",
      description: "Per subscriber and tenant",
    },
    {
      icon: apiPersonalizeIcon,
      title: "Personalize content",
      description: "context.tenant.data in templates",
    },
    {
      icon: apiRouteIcon,
      title: "Route providers",
      description: "Integration conditions on tenant.id",
    },
  ],
  codeLabel: "Trigger from your backend",
  /** Line index (0-based) that Figma highlights. */
  highlightedLine: 4,
  footnote:
    "Keep your existing user and organization IDs. Reuse the same workflows as you onboard new customers.",
  action: {
    label: "Read the multi-tenancy documentation",
    href: MULTI_TENANCY_DOCS,
    clickText: "read_the_multi_tenancy_documentation",
  },
} satisfies {
  titleLines: string[]
  description: string
  steps: IMultiTenancyRow[]
  codeLabel: string
  highlightedLine: number
  footnote: string
  action: IMultiTenancyAction
}

// "Built for applications that serve multiple customers" `82957-1028`.
export const BUILT_FOR = {
  titleLines: ["Built for applications that", "serve multiple customers"],
  description:
    "From B2B SaaS to white-label platforms, deliver notifications that reflect the organization behind every event.",
  cards: [
    {
      icon: builtForB2bSaasIcon,
      title: "B2B SaaS",
      description:
        "Give each customer organization separate notification feeds, preferences, and communication configurations.",
    },
    {
      icon: builtForMarketplacesIcon,
      title: "Marketplaces",
      description:
        "Deliver merchant-specific order updates, payment notifications, and branded messages.",
    },
    {
      icon: builtForWhiteLabelIcon,
      title: "White-label platforms",
      description:
        "Personalize notifications with each customer’s brand and sender identity.",
    },
    {
      icon: builtForEnterpriseIcon,
      title: "Enterprise applications",
      description:
        "Manage distinct notification experiences across business units, teams, and workspaces.",
    },
  ],
} satisfies {
  titleLines: string[]
  description: string
  cards: IMultiTenancyCard[]
}

// "Know what happened to every tenant’s notifications" `82957-1065`.
export const MONITORING = {
  id: "monitoring",
  titleLines: ["Know what happened", "to every tenant’s", "notifications"],
  description:
    "Monitor notification delivery across your customers from one dashboard. Inspect workflow executions, investigate failed deliveries, and understand which notification steps were sent or skipped.",
  illustrationSide: "right",
  illustration: {
    src: monitoringIllustration,
    alt: "Activity Feed across all tenants: Acme task assigned email sent, Globex task assigned email skipped by preferences, Acme invoice paid email sent, and Globex invoice paid email failed through Amazon SES.",
  },
  action: {
    label: "Explore workflow monitoring",
    href: "https://docs.novu.co/platform/workflow/monitor-and-debug-workflow",
    clickText: "explore_workflow_monitoring",
  },
} satisfies IMultiTenancyFeature

// FAQ `82957-1099`. Figma only writes out the first answer; the rest follow
// the multi-tenancy docs.
export const FAQ_SECTION = {
  title: "Frequently asked questions",
  items: [
    {
      question: "Does Novu support multi-tenancy?",
      answer:
        "Yes. Novu provides built-in multi-tenancy through Contexts. You can scope notifications, Inbox feeds, subscriber preferences, and notification content to individual organizations, workspaces, or customers within a shared Novu project.",
    },
    {
      question: "Do I need separate workflows or subscribers for every tenant?",
      answer:
        "No. Define each workflow once and pass a tenant context when you trigger it. Keep one subscriber per user, with the same ID you use in your app, even when that user belongs to several organizations.",
    },
    {
      question:
        "Can users have separate notification preferences for each tenant?",
      answer:
        "Yes. Inbox preferences are scoped to the combination of subscriber and tenant, so a user can keep email on for one organization and turn it off for another.",
    },
    {
      question: "Can I customize notification branding for each customer?",
      answer:
        "Yes. Store tenant details such as name, logo, and plan in the context data, then reference them in your templates with variables like context.tenant.data.name. One template renders with each customer’s branding.",
    },
    {
      question: "Can each tenant use its own notification provider?",
      answer:
        "Yes, for email and SMS. Connect each customer’s provider account as an integration and add [integration conditions](https://docs.novu.co/platform/integrations/integration-conditions) on the tenant. Novu sends through the first integration whose conditions match and uses your primary integration for everyone else.",
    },
    {
      question: "How does Novu separate notifications between tenants?",
      answer:
        "Each trigger carries a tenant context, and Novu associates the notification with that tenant. The Inbox filters by an exact context match, so a user who opens the Inbox in one workspace only sees that workspace’s notifications.",
    },
    {
      question: "Can I use Novu Cloud for multi-tenant notifications?",
      answer:
        "Yes. Contexts are available on Novu Cloud, so you can serve all your customers from one Novu project without running your own notification infrastructure.",
    },
  ],
}

// Final CTA, `title&button` `82957-1679`.
export const CTA = {
  // The page shows the newline from lg (`whitespace-pre-line`), as Figma does.
  title: "Build once.\nDeliver for every tenant.",
  description:
    "Start building multi-tenant notifications with Novu and give every customer a notification experience tailored to their organization.",
  primaryAction: SIGN_UP_ACTION,
  secondaryAction: {
    label: "Read the docs",
    href: MULTI_TENANCY_DOCS,
    clickText: "read_the_docs",
  },
} satisfies {
  title: string
  description: string
  primaryAction: IMultiTenancyAction
  secondaryAction: IMultiTenancyAction
}

/** Reduces [text](url) marks to their text, for structured data. */
export const toPlainText = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
