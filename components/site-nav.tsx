"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { primaryNav, serviceNav } from "@/lib/data/nav";
import { site } from "@/lib/data/site";
import { AnalyticsEvent } from "@/lib/analytics";
import { BrandLogo } from "@/components/brand-logo";
import { HolidayLights } from "@/components/holiday";
import { TrackedLink } from "@/components/ui/tracked-link";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setServicesOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, servicesOpen]);

  return (
    <header className="site-nav">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="container site-nav-inner">
        <a href="/" className="nav-logo" aria-label="CirroFlow Technologies home">
          <BrandLogo priority />
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            <li
              className="nav-services"
              ref={servicesRef}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setServicesOpen(false);
              }}
            >
              <button
                type="button"
                className="nav-services-trigger"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((open) => !open)}
              >
                Services <ChevronDown size={17} strokeWidth={2.5} aria-hidden="true" />
              </button>
              {servicesOpen && (
                <div className="services-menu">
                  <ul>
                    {serviceNav.map((link) => (
                      <li key={link.href}><a href={link.href}>{link.label}</a></li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
            {primaryNav.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <TrackedLink
            href={site.phoneHref}
            className="nav-phone"
            event={AnalyticsEvent.PhoneClick}
            properties={{ location: "nav" }}
          >
            {site.phone}
          </TrackedLink>
          <TrackedLink
            href="/contact"
            className="btn-solid"
            event={AnalyticsEvent.ContactCtaClick}
            properties={{ location: "nav" }}
          >
            Get a free audit
          </TrackedLink>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <HolidayLights />
      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile">
          <ul>
            {[...primaryNav, { label: "Contact", href: "/contact" }].map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
          <p className="mobile-menu-label">Services</p>
          <ul className="mobile-menu-services">
            {serviceNav.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
          <TrackedLink
            href={site.phoneHref}
            className="btn-solid"
            event={AnalyticsEvent.PhoneClick}
            properties={{ location: "nav_mobile" }}
          >
            Call {site.phone}
          </TrackedLink>
        </nav>
      )}
    </header>
  );
}
