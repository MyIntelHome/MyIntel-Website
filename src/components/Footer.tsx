import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { LogoLockup } from "@/components/Logo";
import { Calendar, Facebook, Mail, MapPin, Phone } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_1fr_1.1fr]">
        <div>
          <LogoLockup dark className="h-14 w-auto" />
          <p className="mt-5 max-w-sm text-cream/85">
            Aging-in-place services for older adults and their families across metro Denver.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Services</h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}><Link href={s.href} className="text-cream/85 transition-colors hover:text-cream">{s.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream/85 transition-colors hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li><Link href="/careers" className="text-cream/85 transition-colors hover:text-cream">Careers</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Get in touch</h3>
          <ul className="mt-4 space-y-3.5">
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 text-cream/85 transition-colors hover:text-cream"
              >
                <Phone className="h-5 w-5 shrink-0 text-gold" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="flex items-center gap-3 text-cream/85 transition-colors hover:text-cream"
              >
                <Mail className="h-5 w-5 shrink-0 text-gold" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/85 transition-colors hover:text-cream"
              >
                <Calendar className="h-5 w-5 shrink-0 text-gold" />
                Book a video call
              </a>
            </li>
            <li className="flex items-start gap-3 text-cream/85">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <Link href="/service-area" className="transition-colors hover:text-cream">Serving {site.serviceArea}</Link>
            </li>
            <li>
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/85 transition-colors hover:text-cream"
              >
                <Facebook className="h-5 w-5 shrink-0 text-gold" />
                Follow us on Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-cream/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName} All rights reserved.
          </p>
          <Link href="/privacy" className="transition-colors hover:text-cream">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
