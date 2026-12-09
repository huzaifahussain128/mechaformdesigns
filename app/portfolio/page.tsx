"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useContent } from "@/lib/ContentContext";
import { CATEGORY_PLACEHOLDER, ProjectCategory, ProjectItem } from "@/lib/content";
import TiltCard from "@/components/TiltCard";
import ProjectLightbox from "@/components/ProjectLightbox";

const FILTERS: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "cad", label: "3D CAD Modeling" },
  { key: "sheet-metal", label: "Sheet Metal Design" },
  { key: "assemblies", label: "Mechanical Assemblies" },
  { key: "product-dev", label: "Product Development" },
];

export default function PortfolioPage() {
  const { content } = useContent();
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === "all"
      ? content.projects
      : content.projects.filter((p) => p.category === activeFilter);

  const handleNext = () => {
    if (!activeProject || filteredProjects.length === 0) return;
    const idx = filteredProjects.findIndex((p) => p.id === activeProject.id);
    setActiveProject(filteredProjects[(idx + 1) % filteredProjects.length]);
  };

  const handlePrev = () => {
    if (!activeProject || filteredProjects.length === 0) return;
    const idx = filteredProjects.findIndex((p) => p.id === activeProject.id);
    setActiveProject(
      filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]
    );
  };

  return (
    <main>
      <section className="mf-page-header">
        <div className="container">
          <span className="mf-eyebrow-cyan">ENGINEERING PORTFOLIO</span>
          <h1>Projects &amp; CAD Case Studies</h1>
          <p>{content.portfolio.intro}</p>
        </div>
      </section>

      <section className="mf-section mf-section-slate">
        <div className="container">
          <div className="mf-filter-bar" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`mf-filter-btn ${activeFilter === f.key ? "active" : ""}`}
                onClick={() => setActiveFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mf-cards-grid-3">
            {filteredProjects.map((project) => {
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
                        {project.client || "Industrial Partner"} · {project.software}
                      </span>
                      <h3>{project.title}</h3>
                      <p>{project.desc}</p>
                      <div className="mf-tag-row">
                        {(project.tags || []).map((tag, i) => (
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

          {filteredProjects.length === 0 && (
            <div className="mf-service-card" style={{ textAlign: "center", padding: 48 }}>
              <h3>No projects in this category yet</h3>
              <p style={{ marginBottom: 16 }}>
                Switch category filters or add new projects from the Admin Dashboard.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ margin: "0 auto" }}
                onClick={() => setActiveFilter("all")}
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="mf-section mf-section-white">
        <div className="container">
          <div className="mf-cta-box">
            <div>
              <span className="mf-eyebrow-cyan">START YOUR BUILD</span>
              <h2>Want Similar CAD Precision for Your Next Product?</h2>
              <p>
                Share your requirements and get an engineering estimate with clear milestones and deliverables.
              </p>
            </div>
            <div className="mf-cta-actions">
              <Link href="/contact" className="btn btn-cyan btn-lg">
                <span>Request a Quote</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectLightbox
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </main>
  );
}
