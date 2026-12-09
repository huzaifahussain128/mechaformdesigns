"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Award, Compass } from "lucide-react";
import { useContent } from "@/lib/ContentContext";

export default function AboutPage() {
  const { content } = useContent();

  return (
    <main>
      <section className="mf-page-header">
        <div className="container">
          <span className="mf-eyebrow-cyan">ABOUT MECHAFORM DESIGNS</span>
          <h1>Engineering Precision for Startups &amp; Manufacturers</h1>
          <p>{content.about.heroIntro}</p>
        </div>
      </section>

      <section className="mf-section mf-section-white">
        <div className="container mf-about-split">
          <div>
            <span className="mf-eyebrow-dark">OUR STORY</span>
            <h2 className="mf-section-title" style={{ marginBottom: 20 }}>
              Turning Mechanical Concepts Into Production Reality
            </h2>
            <div className="mf-story-stack">
              {content.about.story.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <div className="mf-quote-callout">{content.about.storyClosing}</div>
            </div>
          </div>

          <div className="mf-mission-card">
            <Compass size={32} color="#00C6FF" style={{ marginBottom: 14 }} />
            <h3>Our Engineering Mission</h3>
            <p>{content.about.mission}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: "0.92rem" }}>
                <CheckCircle2 size={17} color="#00C6FF" />
                <span>SolidWorks 3D Parametric Modeling</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: "0.92rem" }}>
                <CheckCircle2 size={17} color="#00C6FF" />
                <span>AutoCAD 2D Drafting &amp; GD&amp;T</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: "0.92rem" }}>
                <CheckCircle2 size={17} color="#00C6FF" />
                <span>Sheet Metal Flat Patterns &amp; Enclosures</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: "0.92rem" }}>
                <CheckCircle2 size={17} color="#00C6FF" />
                <span>Startup Product Development &amp; DFM</span>
              </div>
            </div>
            <Link href="/contact" className="btn btn-cyan" style={{ width: "100%", justifyContent: "center" }}>
              <span>Discuss Your Project</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mf-section mf-section-slate">
        <div className="container">
          <div className="mf-section-head-center">
            <span className="mf-eyebrow-dark">CORE STRENGTHS</span>
            <h2 className="mf-section-title">Why Engineering Teams Choose Mechaform</h2>
          </div>

          <div className="mf-cards-grid-2">
            {content.about.strengths.map((item, idx) => (
              <div className="mf-service-card" key={idx}>
                <span className="mf-service-num mono" style={{ marginBottom: 8 }}>
                  0{idx + 1} // CAPABILITY
                </span>
                <h3>{item.title}</h3>
                <p style={{ marginBottom: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mf-section mf-section-white">
        <div className="container">
          <div className="mf-section-head">
            <div>
              <span className="mf-eyebrow-dark">CREDENTIALS &amp; MILESTONES</span>
              <h2 className="mf-section-title">Certifications &amp; Track Record</h2>
            </div>
            <Link href="/portfolio" className="btn btn-primary">
              <span>Inspect Completed Work</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mf-cards-grid-3">
            {content.awards.map((awd) => (
              <div className="mf-award-card" key={awd.id}>
                <span className="mf-award-year mono">
                  <Award size={12} style={{ display: "inline", marginRight: 5 }} />
                  {awd.year} · {awd.issuer}
                </span>
                <h3 style={{ fontSize: "1.16rem", marginBottom: 8 }}>{awd.title}</h3>
                <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>{awd.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
