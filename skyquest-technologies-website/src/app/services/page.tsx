// /app/services/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | SkyQuest Technologies",
  description:
    "AI automation, intelligent agents, Power Apps, and Azure integrations — secured on Microsoft.",
};

const services = [
  {
    title: "AI Automation",
    blurb:
      "Event-driven workflows with Azure OpenAI + Power Automate/Logic Apps.",
    anchor: "ai-automation",
  },
  {
    title: "AI Agents",
    blurb:
      "Task copilots that summarize, triage, and take action in Dynamics/SharePoint.",
    anchor: "ai-agents",
  },
  {
    title: "AI Applications",
    blurb:
      "Power Apps with embedded AI for retrieval and decision support.",
    anchor: "ai-apps",
  },
  {
    title: "Power Apps Delivery",
    blurb:
      "Canvas/model-driven apps with AI experiences, Dataverse, and governance.",
    anchor: "power-apps",
  },
  {
    title: "Dynamics 365 Sales",
    blurb:
      "Pipeline design, AI-assisted selling, dashboards, Outlook/Teams integration.",
    anchor: "d365",
  },
  {
    title: "Azure Automation",
    blurb:
      "Functions, Logic Apps, connectors, and secure API integrations.",
    anchor: "azure",
  },
  {
    title: "HubSpot ↔ Dynamics",
    blurb:
      "Lead capture, bi-directional sync, scoring, and sales handoff automation.",
    anchor: "hubspot",
  },
  {
    title: "Azure DevOps",
    blurb:
      "Boards, Repos, and Pipelines for enterprise CI/CD, approvals, and traceability.",
    anchor: "azure-devops",
  },
  {
    title: "GitHub",
    blurb:
      "Org and repo administration, Actions automation, and code security at scale.",
    anchor: "github",
  },
  {
    title: "Power Platform ALM (CI/CD)",
    blurb:
      "Source control, GitHub Actions, solution promotion, and environment governance.",
    anchor: "alm",
  },
  {
    title: "Cost Optimization",
    blurb:
      "Right-sized infra, usage-based patterns, monitoring, and governance.",
    anchor: "cost",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero band (parallax) */}
      <section
        className="relative isolate text-white bg-center bg-cover bg-fixed py-20"
        style={{ backgroundImage: "url('/sections/solutions-background.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 container max-w-6xl">
          <span className="inline-block bg-white/10 text-white text-sm px-4 py-1 rounded-full mb-6">
            AI services
          </span>
          <h1 className="text-4xl font-semibold text-white leading-tight mb-4">
            Automation, agents, and apps—secured on Microsoft.
          </h1>
          <p className="text-gray-200 max-w-3xl">
            We design event-driven automations, task copilots, and Power Apps—
            built on Azure, Dynamics 365, and the Power Platform. Governed from
            day one with least privilege, private networking, and CI/CD.
          </p>
        </div>
        <div className="pointer-events-none h-0 -mb-12 md:-mb-16" />
      </section>

      {/* Branded divider */}
      <div className="h-[1px] bg-gradient-to-r from-[#1A1AFF]/80 via-[#1A1AFF]/30 to-transparent" />

      {/* Services grid (Solution-style cards) */}
      <section className="container max-w-6xl py-14">
        <h2 className="sr-only">Service packages</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} id={s.anchor} className="scroll-mt-24 group relative rounded-2xl bg-white/90 supports-[backdrop-filter]:bg-white/80 backdrop-blur ring-1 ring-slate-200 shadow-sm transition-all duration-300 hover:shadow-lg hover:ring-slate-300">
              <div className="p-6 h-full flex flex-col">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100">
                  {/* Optional icon placeholder */}
                  <span className="text-indigo-500">⚡️</span>
                </div>
                <h3 className="text-slate-900 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">{s.blurb}</p>
                <div className="mt-auto pt-4">
                  <Link href={`#${s.anchor}`} className="text-[13px] font-medium text-indigo-600 group-hover:text-indigo-700 inline-flex items-center gap-1">
                    Learn more <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
              <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/0 group-hover:ring-black/5 transition" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
