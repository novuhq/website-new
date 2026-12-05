import { ROUTE } from "@/constants/routes"

import type { IHostingProps } from "@/components/pages/pricing/hosting/types"

export const PRICING_HOSTING: Omit<IHostingProps, "className"> = {
  title: "Our cloud or yours.",
  subtitle: "Same Novu either way.",
  description:
    "Start on Novu Cloud in minutes. Move inside your own network when compliance asks.",
  annotation: ["Air-gapped", "installs supported."],
  options: [
    {
      id: "cloud",
      icon: "novu",
      eyebrow: "Every plan",
      title: "Novu Cloud",
      description: "Live today. We run, patch and scale it.",
      features: [
        { label: "Nothing to deploy or maintain" },
        { label: "Data stays in the US or EU" },
        { label: "99.9% uptime SLA" },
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
    {
      id: "open_source",
      icon: "github",
      eyebrow: "Free",
      title: "Open source",
      description: "Own the code. Run it free, anywhere.",
      features: [
        { label: "Full source on GitHub", marks: ["github"] },
        { label: "Free to self-host, forever" },
        { label: "Community support on Discord", marks: ["discord"] },
      ],
      cta: {
        kind: "link",
        label: "View on GitHub",
        variant: "secondary",
        href: String(ROUTE.github),
        clickText: "view_on_github",
        isExternal: true,
      },
    },
    {
      id: "self_hosted",
      icon: "shield",
      eyebrow: "Enterprise",
      title: "Enterprise self-hosted",
      description: "Pass security review, keep data in-house.",
      features: [
        { label: "Multi-region or fully air-gapped" },
        { label: "Data never leaves your network", isAccent: true },
        { label: "SSO, RBAC and custom SLAs" },
        { label: "Dedicated enterprise support" },
        { label: "Helm and Kubernetes", marks: ["k8s", "helm"] },
      ],
      cta: {
        kind: "scheduling",
        label: "Book a meeting",
        variant: "secondary",
        clickText: "book_a_meeting",
        source: "pricing_hosting_self_hosted",
      },
    },
  ],
}
