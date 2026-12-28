"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { Close, MapPin, Menu, Phone } from "@/components/icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Care companies talk to our team. Everyone else asks for a visit.
  const cta = pathname === "/partners"
    ? { href: "#partnership-contact", label: "Talk to our team" }
    : { href: "/contact", label: "Request a visit" };

  // aria-current also marks Services on each service page.
  const isCurrent = (href: string) => pathname === href || (href === "/services" && (pathname.startsWith("/services/") || pathname === "/assessments"));

  return (<>
    <div className="top-strip">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/service-area" className="inline-flex min-h-11 items-center gap-2"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /><span>Serving <span className="hidden sm:inline">all of </span>metro Denver</span></Link>
        <p className="hidden lg:block">Licensed, insured occupational therapists and insured installers</p>
        <a href={site.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-extrabold"><Phone className="h-4 w-4 shrink-0" aria-hidden="true" />{site.phone}</a>
      </div>
    </div>
    <header className="sticky top-0 z-50 border-b border-ink/8 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" onClick={() => setOpen(false)} aria-label="MyIntel home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-lg font-bold transition-colors hover:text-navy ${
                isCurrent(item.href) ? "text-navy" : "text-ink/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:block">
          <a
            href={cta.href}
            className="btn-primary whitespace-nowrap !px-5 !py-3 text-base"
          >
            {cta.label}
          </a>
        </div>

        <button
          type="button"
          className="flex min-h-12 items-center gap-2 rounded-lg px-3 py-2 font-bold text-ink xl:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}<span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-ink/8 bg-cream px-5 pb-6 pt-2 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-ink/5 py-3.5 text-lg font-bold ${
                    pathname === item.href ? "text-navy" : "text-ink/80"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={cta.href}
            onClick={() => setOpen(false)}
            className="btn-primary mt-5 w-full"
          >
            {cta.label}
          </a>
        </nav>
      )}
    </header>
  </>);
}

