"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Shield } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useContent } from "@/lib/ContentContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { content } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (isAdminRoute) return null;

  return (
    <header className={`mf-navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container mf-nav-inner">
        <Link href="/" className="mf-nav-brand" aria-label="Mechaform Designs Home">
          <BrandLogo variant="light" size="md" customLogoUrl={content.brandLogo} />
        </Link>

        <nav className="mf-nav-links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`mf-nav-link ${active ? "active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mf-nav-actions">
          <Link href="/admin" className="mf-admin-pill" title="Admin Dashboard">
            <Shield size={14} />
            <span>Admin</span>
          </Link>
          <Link href="/contact" className="btn btn-cyan btn-sm">
            <span>Get a Quote</span>
            <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            className="mf-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mf-mobile-drawer">
          <div className="container mf-mobile-drawer-inner">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mf-mobile-link ${active ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mf-mobile-cta-row">
              <Link href="/contact" className="btn btn-cyan" style={{ flex: 1, justifyContent: "center" }}>
                Get a Quote
              </Link>
              <Link href="/admin" className="btn btn-outline-light" style={{ justifyContent: "center" }}>
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
