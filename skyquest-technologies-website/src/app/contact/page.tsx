// /app/contact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | SkyQuest Technologies",
  description: "Reach out for Microsoft Power Platform, Dynamics 365, and Azure services.",
};

export default function ContactPage() {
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
            Contact
          </span>
          <h1 className="text-4xl font-semibold text-white leading-tight mb-4">
            Send a message
          </h1>
          <p className="text-gray-200 max-w-3xl">
            We typically reply the same business day with next steps and a
            right-sized proposal. We build on Microsoft Power Platform, Dynamics 365
            Sales, and Azure— with enterprise-grade security from day one.
          </p>
        </div>
        <div className="pointer-events-none h-0 -mb-12 md:-mb-16" />
      </section>

      {/* Branded divider */}
      <div className="h-[1px] bg-gradient-to-r from-[#1A1AFF]/80 via-[#1A1AFF]/30 to-transparent" />

      {/* Contact content */}
      <section className="container max-w-6xl py-14">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Info card */}
          <div className="rounded-2xl bg-white/90 supports-[backdrop-filter]:bg-white/80 backdrop-blur ring-1 ring-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Reach us</h2>
            <dl className="text-slate-700 space-y-4">
              <div>
                <dt className="text-sm text-slate-500">Email</dt>
                <dd>
                  <a className="text-indigo-600 hover:underline" href="mailto:hello@skyquesttechnologies.com">
                    info@skyquesttechnologies.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-500">Phone</dt>
                <dd>(844) 475-9778</dd>
              </div>
              <div>
                <dt className="text-sm text-slate-500">Hours</dt>
                <dd>Mon–Fri, 8am–5pm (CT)</dd>
              </div>
              <div>
                <dt className="text-sm text-slate-500">HQ</dt>
                <dd>330 S Second Ave, Suite 200 1602, Minneapolis, MN, 55401</dd>
              </div>
            </dl>

            <div className="mt-6">
              <Link
                href="/services/alm"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm font-medium hover:bg-indigo-700"
              >
                See our CI/CD &amp; ALM
              </Link>
            </div>
          </div>

          {/* Form card */}
          <form
            method="post"
            action="/api/contact"
            className="rounded-2xl bg-white/90 supports-[backdrop-filter]:bg-white/80 backdrop-blur ring-1 ring-slate-200 shadow-sm p-6"
          >
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Tell us about your project</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-1" htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-1" htmlFor="email">Work email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-1" htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-1" htmlFor="topic">Topic</label>
                <select
                  id="topic"
                  name="topic"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option>AI Automation</option>
                  <option>AI Agents</option>
                  <option>Power Apps</option>
                  <option>Dynamics 365 Sales</option>
                  <option>DevOps / CI/CD</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm text-slate-600 mb-1" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 text-white px-5 py-2.5 text-sm font-medium hover:bg-indigo-700"
              >
                Send message
              </button>
              <span className="text-xs text-slate-500">
                We’ll reply same business day.
              </span>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
