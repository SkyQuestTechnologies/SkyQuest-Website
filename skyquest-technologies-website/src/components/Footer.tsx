
import Link from "next/link";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-neutral-800">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src="/logo-white.svg" className="h-12 w-auto" alt="SkyQuest" />
              <span className="font-semibold"></span>
            </div>
            <p className="text-sm text-slate-300">AI-first Microsoft consulting: Power Platform, Dynamics 365, Azure, and GitHub CI/CD.</p>
          </div>
          <div>
            <div className="text-sm font-semibold">Services</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li><Link href="/services#ai-automation" className="hover:text-white hover:underline">AI Automation</Link></li>
              <li><Link href="/services#ai-agents" className="hover:text-white hover:underline">AI Agents</Link></li>
              <li><Link href="/services#ai-apps" className="hover:text-white hover:underline">AI Applications</Link></li>
              <li><Link href="/services#power-apps" className="hover:text-white hover:underline">Power Apps Delivery</Link></li>
              <li><Link href="/services#d365" className="hover:text-white hover:underline">Dynamics 365 Sales</Link></li>
              <li><Link href="/services#alm" className="hover:text-white hover:underline">Power Platform ALM</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Industries</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>Financial Services</li>
              <li>Manufacturing</li>
              <li>Professional Services (SMB)</li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Contact</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>info@skyquesttechnologies.com</li>
              <li>(844) 475-9778</li>
              <li><Link href="/contact" className="hover:text-white hover:underline">Contact form</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800 mt-8 py-4 text-center text-sm text-slate-400">
          © {year} SkyQuest Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
