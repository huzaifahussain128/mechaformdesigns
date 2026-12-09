"use client";

import React, { Suspense } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { useContent } from "@/lib/ContentContext";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  const { content } = useContent();
  const whatsappDigits = (content.contact.whatsapp || "+1 214-896-5298").replace(/[^\d]/g, "");

  return (
    <main>
      <section className="mf-page-header">
        <div className="container">
          <span className="mf-eyebrow-cyan">GET A QUOTE / CONTACT</span>
          <h1>Let&apos;s Engineer Your Product</h1>
          <p>
            Send us your CAD requirements, sketches, or manufacturing goals. Every quote submission is logged directly into our engineering dashboard for rapid review.
          </p>
        </div>
      </section>

      <section className="mf-section mf-section-slate">
        <div className="container mf-contact-layout">
          <div className="mf-contact-panel">
            <span className="mf-eyebrow-cyan">DIRECT CHANNELS</span>
            <h2>Mechaform Designs</h2>
            <p>
              Helping startups &amp; manufacturers bring products to life with SolidWorks, AutoCAD, and DFM-ready 3D modeling.
            </p>

            <div className="mf-contact-items">
              <div className="mf-contact-item">
                <div className="mf-contact-item-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <small>WhatsApp / Direct</small>
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content.contact.whatsapp || "+1 214-896-5298"}
                  </a>
                </div>
              </div>

              <div className="mf-contact-item">
                <div className="mf-contact-item-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <small>Engineering Email</small>
                  <a href={`mailto:${content.contact.email}`}>
                    {content.contact.email}
                  </a>
                </div>
              </div>

              <div className="mf-contact-item">
                <div className="mf-contact-item-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <small>Service Area</small>
                  <strong>{content.contact.location || content.brand.location}</strong>
                </div>
              </div>
            </div>

            <span className="mf-eyebrow-cyan" style={{ marginBottom: 12 }}>
              SOCIAL PROFILES
            </span>
            <div className="mf-footer-socials">
              {content.contact.instagram && (
                <a
                  href={content.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mf-social-btn"
                  aria-label="Instagram @mechaform_design"
                >
                  <Instagram size={18} />
                </a>
              )}
              {content.contact.facebook && (
                <a
                  href={content.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mf-social-btn"
                  aria-label="Facebook MechaForm Design"
                >
                  <Facebook size={18} />
                </a>
              )}
            </div>
          </div>

          <div className="mf-form-card">
            <span className="mf-eyebrow-dark">PROJECT INQUIRY FORM</span>
            <h2 style={{ fontSize: "1.55rem", marginBottom: 20 }}>
              Request a CAD &amp; Design Quote
            </h2>
            <Suspense fallback={<p>Loading quote form...</p>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
