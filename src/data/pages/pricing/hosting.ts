import { ROUTE } from "@/constants/routes"
import { SELF_HOSTED_RUNS_ON } from "@/data/pages/pricing/hero"

import type { IHostingProps } from "@/components/pages/pricing/hosting/types"

export const PRICING_HOSTING: Omit<IHostingProps, "className"> = {
  title: "Our cloud or yours.",
  subtitle: "Same Novu either way.",
  description:
    "Start on Novu Cloud in minutes. Move inside your own network when compliance asks.",
  cloud: {
    label: "Our cloud",
    option: {
      id: "cloud",
      icon: "novu",
      eyebrow: "Every plan",
      title: "Novu Cloud",
      description: "Live today. We run, patch and scale it.",
      features: [
        { label: "Nothing to deploy or maintain" },
        { label: "Data stays in the US or EU" },
        { label: "99.9% uptime SLA from Pro" },
        { label: "SOC 2 and ISO 27001 reports from Team" },
      ],
      cta: {
        kind: "link",
        label: "Start for free",
        variant: "primary",
        href: String(ROUTE.dashboardV2SignUp),
        clickText: "start_for_free",
      },
    },
  },
  own: {
    label: "Your cloud",
    runsOn: SELF_HOSTED_RUNS_ON,
    compare: {
      label: "Community vs Enterprise Edition",
      href: String(ROUTE.docsProjectDifferences),
      clickText: "community_vs_enterprise_edition",
    },
    selfHosted: {
      id: "self_hosted",
      icon: "shield",
      eyebrow: "Self-hosted",
      title: "Novu Enterprise Edition",
      description: "Pass security review, keep data in-house.",
      featuresLabel: "Community Edition, plus",
      features: [
        { label: "SSO, RBAC and audit logs" },
        { label: "Helm and Kubernetes tooling", marks: ["k8s", "helm"] },
        { label: "Dedicated support, custom SLAs" },
        { label: "Multi-region or fully air-gapped" },
        { label: "Data never leaves your network" },
      ],
      cta: {
        kind: "scheduling",
        label: "Book a meeting",
        variant: "secondary",
        clickText: "book_a_meeting",
        source: "pricing_hosting_self_hosted",
      },
    },
    openSource: {
      id: "open_source",
      icon: "github",
      eyebrow: "Free",
      title: "Novu Community Edition",
      description:
        "Open source and free to run, with community support on Discord.",
      link: {
        label: "View on GitHub",
        href: String(ROUTE.github),
        clickText: "view_on_github",
      },
    },
  },
}
