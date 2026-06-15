
import Image from "next/image";
import Link from "next/link";
import ServiceCard from "../components/ServiceCard";
import dynamic from 'next/dynamic';

const PartnerCarousel = dynamic(() => import('../components/PartnerCarousel'), { ssr: false });

// ... where you want it to render:



function Card({ title, body, href }: { title: string; body: string; href: string }) {
  return (
    <Link href={href} className="card group transition-transform hover:-translate-y-0.5">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100">
        <span className="text-lg">⚡</span>
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[var(--brand-mute)]">{body}</p>
      <div className="mt-4 text-sm font-medium text-[var(--brand-primary)] group-hover:underline">Learn more →</div>
    </Link>
  );
}

function Feature({ title, body, img }: { title: string; body: string; img: string }) {
  return (
    <div className="surface p-6">
      <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl border border-[var(--brand-line)]">
        <Image src={img} alt={title} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-[var(--brand-mute)]">{body}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden section gradient-indigo">
        <div className="absolute inset-0 -z-10">
          <Image src="/hero-enterprise.jpg" alt="Abstract enterprise network" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="container flex min-h-[68vh] flex-col items-center justify-center py-28 text-center">
          <p className="pill mb-4">AI-first on Microsoft • Power Platform • Dynamics 365 • Azure • GitHub Actions</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">Build smarter on Microsoft—fast.</h1>
          <p className="mt-3 text-white/90">
            SkyQuest Technologies delivers AI automations, intelligent agents, and secure Power Apps that remove manual work and grow revenue.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/services" className="btn-primary bg-white text-[var(--brand-ink)] hover:bg-slate-100">Explore Services</Link>
            <Link href="/contact" className="btn-primary bg-white text-[var(--brand-ink)] hover:bg-slate-100">Get a Quote</Link>
          </div>
          <ul className="mx-auto mt-8 grid max-w-2xl gap-2 text-sm text-white">
            <li>• AI automation in weeks, not months</li>
            <li>• Dynamics 365 Sales pipelines & agent assist</li>
            <li>• Power Apps with enterprise-grade security</li>
          </ul>
        </div>
      </section>

      {/* <div className="border-t-4 border-black"></div> */}

      {/* ENTERPRISE PLATFORM BADGES — after first Showcase */}

      <section id="partners-band" className="relative bg-black -mt-12 md:-mt-15 pt-12 md:pt-8">
        <PartnerCarousel />
      </section>


      {/* <div className="border-t-4 border-black"></div> */}

      {/* 
      <Showcase
        theme=""
        eyebrow="Delivery approach"
        title="Short iterations, visible progress, strong governance."
        body="Two-week sprints, demos, and acceptance criteria in the open. We document, train, and set up CI/CD to keep quality and cost under control."
        cta={{ href: "/services#delivery", label: "How we deliver" }}
        image={{ src: "/sections/delivery-iteration.jpg", alt: "Iteration plan and CI/CD pipeline" }}
        glow */}
      {/* /> */}

      {/* <section className="section gradient-dark">
        <div className="container">
          <div className="grid md:grid-cols-2 items-center gap-10 md:gap-14">
            <div>
              <div className="pill mb-3">Security & governance</div>
              <h2 className="text-3xl font-semibold tracking-tight text-white">Enterprise-grade controls from day one.</h2>
              <p className="mt-3 text-slate-300 max-w-prose">
                Managed Identities, Key Vault, private networking, and quality gates in CI/CD. We align to your data residency and compliance needs.
              </p>
              <div className="mt-6">
                <a href="/contact" className="btn-glow">Request security brief</a>
              </div>
            </div>
            <div className="img-frame img-shadow">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/sections/security-controls.jpg"
                  alt="Key Vault, private links, and policy"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* AI SERVICES */}

      <section className="relative bg-[#f3f6fb]">
        <div className="container py-16">
          <h2 className="text-3xl font-semibold">AI services</h2>
          <p className="mt-2 text-slate-600">
            Automation, AI agents, and applications—secured on Microsoft.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              title="AI Automation"
              desc="Event-driven workflows with Azure OpenAI + Power Automate/Logic Apps."
              href="/services#ai-automation"
              icon="/icons/flow.svg"
            />
            <ServiceCard
              title="AI Agents"
              desc="Task copilots that summarize, triage, and take action in Dynamics/SharePoint."
              href="/services#ai-agents"
              icon="/icons/agent.svg"
            />
            <ServiceCard
              title="AI Applications"
              desc="Power Apps with embedded AI for retrieval and decision support."
              href="/services#ai-apps"
              icon="/icons/app.svg"
            />
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section
        id="solutions"
        className="relative isolate text-black bg-center bg-cover bg-fixed"
        style={{
          backgroundImage: "url('/sections/solutions-background.jpeg')",
        }}
      >
        {/* overlay lives on its own, not as a parent of content */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* content in normal document flow */}
        <div className="relative z-10 container py-24 md:py-32">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Solutions</h2>
            <p className="mt-2 text-white/90">Packages designed for time-to-value and measurable ROI.</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card title="AI Automation" body="Event-driven workflows with Azure OpenAI + Power Automate/Logic Apps." href="/services#ai-automation" />
            <Card title="AI Agents" body="Task copilots that summarize, triage, and take action in Dynamics/SharePoint." href="/services#ai-agents" />
            <Card title="AI Applications" body="Power Apps with embedded AI for retrieval and decision support." href="/services#ai-apps" />
            <Card title="Power Apps Delivery" body="Canvas/model-driven apps with AI experiences, Dataverse, and governance." href="/services#power-apps" />
            <Card title="Dynamics 365 Sales" body="Pipeline design, AI-assisted selling, dashboards, Outlook/Teams integration." href="/services#d365" />
            <Card title="Azure Automation" body="Functions, Logic Apps, connectors, and secure API integrations." href="/services#azure" />
            <Card title="HubSpot ↔ Dynamics" body="Lead capture, bi-directional sync, scoring, and sales handoff automation." href="/services#hubspot" />
            <Card title="Azure DevOps" body="Boards, Repos, and Pipelines for enterprise CI/CD, approvals, and traceability." href="/services#azure-devops" />
            <Card title="GitHub" body="Org and repo administration, Actions automation, and code security at scale." href="/services#github" />
            <Card title="Cost Optimization" body="Right-sized infra, usage-based patterns, monitoring, and governance." href="/services#cost" />
          </div>
        </div>
      </section>

      {/* clear separation */}



      {/* ===== Delivery approach ===== */}
      <section
        id="delivery"
        className="relative bg-[#0b1120] text-white py-20 isolate overflow-hidden"
      >
        <div className="container relative z-10 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <span className="inline-block bg-white/10 text-white text-sm px-3 py-1 rounded-full mb-6">
              Delivery approach
            </span>
            <h2 className="text-3xl font-semibold leading-tight mb-4">
              Short iterations, visible progress, strong governance.
            </h2>
            <p className="text-white-200 mb-6">
              Two-week sprints, demos, and acceptance criteria in the open. We
              document, train, and set up CI/CD to keep quality and cost under
              control.
            </p>
            <button className="bg-white text-[#0b1120] px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
              How we deliver
            </button>
          </div>

          {/* Your image or visual block */}
          <div className="bg-white/5 border border-white/10 rounded-2xl h-[300px] flex items-center justify-center">
            <p className="text-gray-300 italic">Iterative delivery with demos and CI/CD</p>
          </div>
        </div>
      </section>

      {/* subtle divider */}
      <div className="pointer-events-none h-0 -mb-12 md:-mb-16"></div>

      {/* SECURITY & GOVERNANCE */}
      <section
        id="security"
        className="relative isolate text-white bg-center bg-cover bg-fixed py-20"
        style={{ backgroundImage: "url('/sections/solutions-background.jpeg')" }}
      >
        {/* overlay for contrast */}
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 container">
          <span className="inline-block bg-white/10 text-white text-sm px-3 py-1 rounded-full mb-6">
            Security & governance
          </span>

          <h2 className="text-3xl font-semibold mb-8">
            Enterprise-grade controls from day one.
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-slate-100">
            <div>
              <p>Least privilege & Managed Identities</p>
              <p>Private Links/VNET & network isolation</p>
            </div>
            <div>
              <p>Azure Key Vault & secret rotation</p>
              <p>DLP, data residency, and auditability</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <span className="bg-white/10 px-4 py-1 rounded-full text-sm">SOC 2</span>
            <span className="bg-white/10 px-4 py-1 rounded-full text-sm">ISO 27001</span>
            <span className="bg-white/10 px-4 py-1 rounded-full text-sm">GDPR</span>
            <span className="bg-white/10 px-4 py-1 rounded-full text-sm">Microsoft Entra</span>
          </div>
        </div>

        {/* small negative margin to flow into next section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 -z-10 bg-gradient-to-b from-transparent to-white md:pt-16" />
      </section>
    </>
  );
}
