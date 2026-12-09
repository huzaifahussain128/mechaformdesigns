"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useContent } from "@/lib/ContentContext";

export default function ContactForm() {
  const { content } = useContent();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(preselectedService || "SolidWorks 3D CAD Modeling");
  const [budget, setBudget] = useState("$250 – $1,000");
  const [timeline, setTimeline] = useState("1–2 Weeks");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const serviceOptions = Array.from(
    new Set([
      ...content.services.items.map((s) => s.title),
      "3D CAD Modeling",
      "Sheet Metal Design",
      "Mechanical Assemblies",
      "Product Development",
      "General Engineering Consultation",
    ])
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          phone,
          service,
          budget,
          timeline,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit inquiry");
      }

      setStatus({
        type: "success",
        text: "Thank you! Your project inquiry has been received and logged in our engineering portal. We will respond within 24 hours.",
      });
      setName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setMessage("");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to send inquiry";
      setStatus({ type: "error", text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="mf-contact-form" onSubmit={handleSubmit}>
      <div className="mf-form-row-2">
        <div className="mf-field">
          <label htmlFor="inq-name">Full Name *</label>
          <input
            id="inq-name"
            type="text"
            required
            placeholder="Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mf-field">
          <label htmlFor="inq-email">Work Email *</label>
          <input
            id="inq-email"
            type="email"
            required
            placeholder="alex@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="mf-form-row-2">
        <div className="mf-field">
          <label htmlFor="inq-company">Company / Startup</label>
          <input
            id="inq-company"
            type="text"
            placeholder="Optional"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <div className="mf-field">
          <label htmlFor="inq-phone">Phone / WhatsApp</label>
          <input
            id="inq-phone"
            type="text"
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="mf-form-row-3">
        <div className="mf-field">
          <label htmlFor="inq-service">Required Service *</label>
          <select
            id="inq-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="mf-field">
          <label htmlFor="inq-budget">Estimated Budget</label>
          <select id="inq-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="Under $250">Under $250</option>
            <option value="$250 – $1,000">$250 – $1,000</option>
            <option value="$1,000 – $3,500">$1,000 – $3,500</option>
            <option value="$3,500+">$3,500+</option>
          </select>
        </div>
        <div className="mf-field">
          <label htmlFor="inq-timeline">Target Timeline</label>
          <select id="inq-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)}>
            <option value="Urgent (2–3 Days)">Urgent (2–3 Days)</option>
            <option value="1–2 Weeks">1–2 Weeks</option>
            <option value="1 Month">1 Month</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>
      </div>

      <div className="mf-field">
        <label htmlFor="inq-message">Project Specifications &amp; Manufacturing Method *</label>
        <textarea
          id="inq-message"
          rows={5}
          required
          placeholder="Describe your part, enclosure, or assembly requirements, target materials, dimensions, and required output files (STEP, SLDPRT, DXF, DWG)..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {status && (
        <div className={`mf-form-alert ${status.type}`}>
          {status.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{status.text}</span>
        </div>
      )}

      <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
        <Send size={16} />
        <span>{submitting ? "Submitting Inquiry..." : "Submit Quote Request"}</span>
      </button>
    </form>
  );
}
