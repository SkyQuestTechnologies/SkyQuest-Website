
"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 border-b border-[var(--brand-line)]">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="SkyQuest Technologies" width={225} height={58} priority />
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={"px-3 py-2 text-sm font-medium " + (pathname === l.href ? "text-[var(--brand-ink)]" : "text-[var(--brand-mute)] hover:text-[var(--brand-ink)]")}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="ml-2 btn-primary">Get a Quote</Link>
        </nav>

        <button aria-label="Open menu" onClick={()=>setOpen(v=>!v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--brand-line)] md:hidden">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2"/></svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--brand-line)] bg-white/95 backdrop-blur md:hidden">
          <nav className="container flex flex-col gap-1 py-2">
            {links.map(l => (
              <Link key={l.href} href={l.href}
                className="rounded-lg px-2 py-2 text-sm text-[var(--brand-mute)] hover:bg-slate-50 hover:text-[var(--brand-ink)]">
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="ml-2 btn-primary">Get a Quote</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
