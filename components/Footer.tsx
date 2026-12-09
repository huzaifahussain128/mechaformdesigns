"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Facebook, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useContent } from "@/lib/ContentContext";

export default function Footer() {
  const pathname = usePathname();
  const { content } = useContent();

  if (pathname?.startsWith("/admin")) return null;

  const whatsappDigits = (content.contact.whatsapp || "+1 214-896-5298").replace(/[^\d]/g, "");

  return (
    <footer className="mf-footer">
      <div className="container">
        <div className="mf-footer-grid">
          <div className="mf-footer-brand">
            <Link href="/" aria-label="Mechaform Designs Home">
              <BrandLogo variant="light" size="md" customLogoUrl={content.brandLogo} />
            </Link>
            <p className="mf-footer-desc">
              {content.brand.tagline} Precision SolidWorks 3D modeling, AutoCAD drafting, sheet metal enclosures, and DFM engineering for startups and manufacturers.
            </p>
            <div className="mf-footer-socials">
              {content.contact.instagram && (
                <a
                  href={content.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mf-social-btn"
                  aria-label="Mechaform Designs Instagram"
                >
                  <Instagram size={17} />
                </a>
              )}
              {content.contact.facebook && (
                <a
                  href={content.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mf-social-btn"
                  aria-label="Mechaform Designs Facebook"
                >
                  <Facebook size={17} />
                </a>
              )}
              {content.contact.email && (
                <a
                  href={`mailto:${content.contact.email}`}
                  className="mf-social-btn"
                  aria-label="Email Mechaform Designs"
                >
                  <Mail size={17} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="mf-footer-heading">Navigation</h4>
            <ul className="mf-footer-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/portfolio">Projects &amp; Portfolio</Link></li>
              <li><Link href="/contact">Request a Quote</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mf-footer-heading">Capabilities</h4>
            <ul className="mf-footer-list">
              {content.services.items.slice(0, 5).map((svc) => (
                <li key={svc.id}>
                  <Link href={`/services#${svc.id}`}>{svc.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mf-footer-heading">Direct Contact</h4>
            <ul className="mf-footer-contact">
              <li>
                <Phone size={15} />
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: {content.contact.whatsapp || "+1 214-896-5298"}
                </a>
              </li>
              <li>
                <Mail size={15} />
                <a href={`mailto:${content.contact.email}`}>
                  {content.contact.email}
                </a>
              </li>
              <li>
                <MapPin size={15} />
                <span>{content.contact.location || content.brand.location}</span>
              </li>
            </ul>
            <Link href="/contact" className="mf-footer-cta">
              Start Your Project <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="mf-footer-bottom">
          <p>© {new Date().getFullYear()} {content.brand.name}. All rights reserved.</p>
          <div className="mf-footer-bottom-links">
            <span className="mono">SOLIDWORKS · AUTOCAD · DFM</span>
            <Link href="/admin">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
