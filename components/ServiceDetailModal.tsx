"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, CheckCircle2, Clock, ArrowUpRight } from "lucide-react";
import { ServiceItem, ICONS } from "@/lib/content";

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export default function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="mf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
      onClick={onClose}
    >
      <div className="mf-service-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mf-service-modal-head">
          <div className="mf-service-modal-icon">
            {service.image ? (
              <img src={service.image} alt={service.title} />
            ) : (
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                dangerouslySetInnerHTML={{
                  __html: ICONS[service.icon] || ICONS.generic,
                }}
              />
            )}
          </div>
          <button type="button" className="mf-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <span className="mf-eyebrow-dark">SERVICE SPECIFICATION</span>
        <h2>{service.title}</h2>
        <p className="mf-service-modal-desc">{service.desc}</p>

        <div className="mf-service-modal-meta">
          <div>
            <span className="mono">ESTIMATED PRICING</span>
            <strong>{service.price}</strong>
          </div>
          {service.turnaround && (
            <div>
              <span className="mono">TYPICAL TURNAROUND</span>
              <strong>
                <Clock size={14} style={{ display: "inline", marginRight: 5 }} />
                {service.turnaround}
              </strong>
            </div>
          )}
        </div>

        <div className="mf-service-modal-deliv">
          <h4>Key Deliverables &amp; Engineering Scope</h4>
          <ul>
            {service.deliverables.map((item, idx) => (
              <li key={idx}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mf-service-modal-footer">
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="btn btn-primary"
            onClick={onClose}
          >
            <span>Request This Service</span>
            <ArrowUpRight size={16} />
          </Link>
          <button type="button" className="btn btn-slate" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
