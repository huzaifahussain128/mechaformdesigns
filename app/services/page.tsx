"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { useContent } from "@/lib/ContentContext";
import { ICONS, ServiceItem } from "@/lib/content";
import TiltCard from "@/components/TiltCard";
import ServiceDetailModal from "@/components/ServiceDetailModal";

export default function ServicesPage() {
  const { content } = useContent();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <main>
      <section className="mf-page-header">
        <div className="container">
          <span className="mf-eyebrow-cyan">CAD &amp; MECHANICAL ENGINEERING SERVICES</span>
          <h1>Precision Design Services Built for Production</h1>
          <p>{content.services.heroIntro}</p>
        </div>
      </section>

      <section className="mf-section mf-section-slate">
        <div className="container">
          <div className="mf-cards-grid-2">
            {content.services.items.map((svc, idx) => (
              <TiltCard key={svc.id}>
                <article id={svc.id} className="mf-service-card">
                  <div className="mf-service-card-top">
                    <div className="mf-service-icon-box">
                      {svc.image ? (
                        <img src={svc.image} alt={svc.title} />
                      ) : (
                        <svg
                          width="25"
                          height="25"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          dangerouslySetInnerHTML={{
                            __html: ICONS[svc.icon] || ICONS.generic,
                          }}
                        />
                      )}
                    </div>
                    <span className="mf-service-num mono">
                      SERVICE // {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>

                  <ul className="mf-mini-features">
                    {svc.deliverables.map((feat, i) => (
                      <li key={i}>
                        <CheckCircle2 size={15} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 0",
                      borderTop: "1px solid var(--surface-border)",
                      fontSize: "0.85rem",
                      color: "var(--ink-muted)",
                    }}
                  >
                    <span className="mf-price-tag">{svc.price}</span>
                    {svc.turnaround && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <Clock size={14} /> {svc.turnaround}
                      </span>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
                    <Link
                      href={`/contact?service=${encodeURIComponent(svc.title)}`}
                      className="btn btn-primary btn-sm"
                    >
                      <span>{svc.cta || "Request This Service"}</span>
                      <ArrowUpRight size={15} />
                    </Link>
                    <button
                      type="button"
                      className="btn btn-slate btn-sm"
                      onClick={() => setSelectedService(svc)}
                    >
                      View Specifications
                    </button>
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="mf-section mf-section-white">
        <div className="container">
          <div className="mf-cta-box">
            <div>
              <span className="mf-eyebrow-cyan">CUSTOM ENGINEERING SCOPE</span>
              <h2>Need a Custom Multi-Part Assembly or Ongoing CAD Support?</h2>
              <p>
                We offer dedicated hourly and project-based CAD engineering retainers for startups and machine shops.
              </p>
            </div>
            <div className="mf-cta-actions">
              <Link href="/contact" className="btn btn-cyan btn-lg">
                <span>Request Custom Quote</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </main>
  );
}
