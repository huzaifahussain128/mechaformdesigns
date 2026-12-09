"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Layers, Cpu } from "lucide-react";
import { useContent } from "@/lib/ContentContext";
import { ICONS, CATEGORY_PLACEHOLDER, ProjectItem, ServiceItem } from "@/lib/content";
import StatCard from "@/components/StatCard";
import TiltCard from "@/components/TiltCard";
import ProjectLightbox from "@/components/ProjectLightbox";
import ServiceDetailModal from "@/components/ServiceDetailModal";

const HeroCadScene = dynamic(() => import("@/components/HeroCadScene"), {
  ssr: false,
  loading: () => (
    <div className="cad-viewport-shell">
      <div className="cad-viewport-header">
        <div className="cad-viewport-title">
          <span className="cad-live-dot" />
          <span className="mono">VIEWPORT // MF-ROTOR-ASM.SLDASM</span>
        </div>
      </div>
      <div className="cad-canvas-wrap cad-fallback">
        <span className="mono" style={{ fontSize: "0.82rem" }}>
          INITIALIZING 3D CAD VIEWPORT...
        </span>
      </div>
      <div className="cad-viewport-footer">
        <span className="mono">SOLIDWORKS CAD MESH</span>
        <span className="mono cad-coords">TOL ±0.02MM</span>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const { content } = useContent();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const featuredProjects = content.projects.filter((p) => p.featured).slice(0, 6);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : content.projects.slice(0, 6);

  const handleNextProject = () => {
    if (!activeProject) return;
    const idx = displayProjects.findIndex((p) => p.id === activeProject.id);
    setActiveProject(displayProjects[(idx + 1) % displayProjects.length]);
  };

  const handlePrevProject = () => {
    if (!activeProject) return;
    const idx = displayProjects.findIndex((p) => p.id === activeProject.id);
    setActiveProject(displayProjects[(idx - 1 + displayProjects.length) % displayProjects.length]);
  };

  return (
    <main>
      {/* ============ HERO SECTION ============ */}
      <section className="mf-hero">
        <div className="mf-hero-grid-bg" />
        <div className="container mf-hero-layout">
          <div>
            <span className="mf-badge-pill mono">{content.home.heroBadge}</span>
            <h1>
              <span className="mf-hero-highlight">{content.home.heroHeadline}</span>
            </h1>
            <p className="mf-hero-lead">{content.home.heroIntro}</p>

            <div className="mf-hero-ctas">
              <Link href="/contact" className="btn btn-cyan btn-lg">
                <span>Request a Project Quote</span>
                <ArrowUpRight size={18} />
              </Link>
              <Link href="/portfolio" className="btn btn-outline-light btn-lg">
                <span>Explore CAD Portfolio</span>
              </Link>
            </div>

            <div className="mf-hero-trust-row">
              <span>
                <ShieldCheck size={16} /> SolidWorks &amp; AutoCAD Certified
              </span>
              <span>
                <Layers size={16} /> Fabrication &amp; DFM Ready
              </span>
              <span>
                <Cpu size={16} /> Startups &amp; Manufacturers
              </span>
            </div>
          </div>

          <div>
            <HeroCadScene />
          </div>
        </div>
      </section>

      {/* ============ METRICS BAND ============ */}
      <section className="mf-stats-band">
        <div className="container mf-stats-grid">
          {content.home.stats.map((st, idx) => (
            <StatCard
              key={idx}
              dimLabel={`METRIC // 0${idx + 1}`}
              label={st.label}
              target={st.value}
              suffix={st.suffix}
            />
          ))}
        </div>
      </section>

      {/* ============ FEATURED SERVICES ============ */}
      <section className="mf-section mf-section-slate">
        <div className="container">
          <div className="mf-section-head">
            <div>
              <span className="mf-eyebrow-dark">ENGINEERING CAPABILITIES</span>
              <h2 className="mf-section-title">Mechanical Design Services</h2>
              <p className="mf-section-sub">
                From parametric 3D CAD parts and sheet metal enclosures to multi-part assemblies and shop-ready 2D drawings.
              </p>
            </div>
            <Link href="/services" className="btn btn-primary">
              <span>View All Services</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mf-cards-grid-3">
            {content.services.items.slice(0, 6).map((svc, idx) => (
              <TiltCard key={svc.id}>
                <article className="mf-service-card">
                  <div className="mf-service-card-top">
                    <div className="mf-service-icon-box">
                      {svc.image ? (
                        <img src={svc.image} alt={svc.title} />
                      ) : (
                        <svg
                          width="24"
                          height="24"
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
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>

                  <ul className="mf-mini-features">
                    {svc.deliverables.slice(0, 3).map((d, i) => (
                      <li key={i}>
                        <CheckCircle2 size={15} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mf-service-card-foot">
                    <span className="mf-price-tag">{svc.price}</span>
                    <button
                      type="button"
                      className="mf-text-btn"
                      onClick={() => setActiveService(svc)}
                    >
                      <span>Service Specs</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HIGHLIGHTED PROJECTS ============ */}
      <section className="mf-section mf-section-white">
        <div className="container">
          <div className="mf-section-head">
            <div>
              <span className="mf-eyebrow-dark">SELECTED CASE STUDIES</span>
              <h2 className="mf-section-title">Featured CAD &amp; Product Work</h2>
              <p className="mf-section-sub">
                Real-world mechanical assemblies, CNC manifolds, sheet metal enclosures, and startup hardware prototypes.
              </p>
            </div>
            <Link href="/portfolio" className="btn btn-slate">
              <span>Full Portfolio</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mf-cards-grid-3">
            {displayProjects.map((project) => {
              const fallback =
                CATEGORY_PLACEHOLDER[project.category] || CATEGORY_PLACEHOLDER.cad;
              const thumb =
                project.image ||
                (project.images && project.images[0]) ||
                fallback;

              return (
                <TiltCard
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                >
                  <article className="mf-project-card">
                    <div className="mf-project-thumb">
                      <img src={thumb} alt={project.title} />
                      <span className="mf-project-badge mono">
                        {project.categoryLabel}
                      </span>
                    </div>
                    <div className="mf-project-body">
                      <span className="mf-project-client">
                        {project.client || "Industrial Client"}
                      </span>
                      <h3>{project.title}</h3>
                      <p>{project.desc}</p>
                      <div className="mf-tag-row">
                        {(project.tags || []).slice(0, 3).map((tag, i) => (
                          <span key={i} className="mf-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ PROCESS & CLIENT TRUST ============ */}
      <section className="mf-section mf-section-navy">
        <div className="mf-hero-grid-bg" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="mf-section-head-center">
            <span className="mf-eyebrow-cyan">ENGINEERING WORKFLOW</span>
            <h2 className="mf-section-title" style={{ color: "#FFFFFF" }}>
              From Concept Sketch to Fabrication Floor
            </h2>
            <p className="mf-section-sub" style={{ color: "#94B3D8", margin: "0 auto" }}>
              A structured, transparent mechanical design process built for hardware founders and manufacturing engineers.
            </p>
          </div>

          <div className="mf-process-grid">
            {content.home.processSteps.map((step) => (
              <div className="mf-glass-card" key={step.step}>
                <span className="mf-step-num mono">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUOTE / CONSULTATION CTA ============ */}
      <section className="mf-section mf-section-slate">
        <div className="container">
          <div className="mf-cta-box">
            <div>
              <span className="mf-eyebrow-cyan">READY TO BUILD?</span>
              <h2>Have a Part, Enclosure, or Product Idea?</h2>
              <p>
                Send us your sketches, reference files, or technical brief. We deliver accurate SolidWorks &amp; AutoCAD models ready for prototyping and manufacturing.
              </p>
            </div>
            <div className="mf-cta-actions">
              <Link href="/contact" className="btn btn-cyan btn-lg">
                <span>Get a Free Quote</span>
                <ArrowUpRight size={18} />
              </Link>
              <a
                href={`https://wa.me/${(content.contact.whatsapp || "+1 214-896-5298").replace(/[^\d]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-lg"
              >
                <span>WhatsApp Engineering</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProjectLightbox
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
      <ServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
      />
    </main>
  );
}
