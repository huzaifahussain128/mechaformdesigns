"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Layers, Wrench, User } from "lucide-react";
import { ProjectItem, CATEGORY_PLACEHOLDER } from "@/lib/content";

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ProjectLightbox({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectLightboxProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const fallback = CATEGORY_PLACEHOLDER[project.category] || CATEGORY_PLACEHOLDER.cad;
  const gallery =
    project.images && project.images.length > 0
      ? project.images
      : project.image
      ? [project.image]
      : [fallback];

  const currentSrc = gallery[activeImageIdx] || gallery[0] || fallback;

  return (
    <div
      className="mf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div className="mf-lightbox-card" onClick={(e) => e.stopPropagation()}>
        <div className="mf-lightbox-topbar">
          <div className="mf-lightbox-meta-bar">
            <span className="mf-pill-cyan mono">{project.categoryLabel}</span>
            {project.year && <span className="mono mf-muted-sm">{project.year}</span>}
          </div>
          <div className="mf-lightbox-controls">
            <button type="button" className="mf-icon-btn" onClick={onPrev} aria-label="Previous project">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="mf-icon-btn" onClick={onNext} aria-label="Next project">
              <ChevronRight size={18} />
            </button>
            <button type="button" className="mf-icon-btn" onClick={onClose} aria-label="Close modal">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="mf-lightbox-body">
          <div className="mf-lightbox-media">
            <div className="mf-lightbox-main-img">
              <img src={currentSrc} alt={project.title} />
            </div>
            {gallery.length > 1 && (
              <div className="mf-lightbox-thumbs">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`mf-thumb-btn ${idx === activeImageIdx ? "active" : ""}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    <img src={imgUrl} alt={`${project.title} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mf-lightbox-info">
            <h2>{project.title}</h2>
            <p className="mf-lightbox-full">{project.full || project.desc}</p>

            <div className="mf-spec-grid">
              <div className="mf-spec-box">
                <span className="mf-spec-label">
                  <User size={13} /> Client
                </span>
                <strong>{project.client || "Confidential Partner"}</strong>
              </div>
              <div className="mf-spec-box">
                <span className="mf-spec-label">
                  <Wrench size={13} /> Software
                </span>
                <strong>{project.software}</strong>
              </div>
              <div className="mf-spec-box">
                <span className="mf-spec-label">
                  <Layers size={13} /> Deliverables
                </span>
                <strong>{project.output}</strong>
              </div>
            </div>

            {project.tags && project.tags.length > 0 && (
              <div className="mf-tag-row">
                {project.tags.map((tag, i) => (
                  <span key={i} className="mf-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mf-lightbox-actions">
              <Link
                href={`/contact?service=${encodeURIComponent(project.categoryLabel)}`}
                className="btn btn-primary"
                onClick={onClose}
              >
                <span>Request Similar Project</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
