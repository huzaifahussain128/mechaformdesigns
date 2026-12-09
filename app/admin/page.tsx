"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import "../admin.css";
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  RefreshCw,
  LogOut,
  ExternalLink,
  RotateCcw,
  Palette,
  Check,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { useContent } from "@/lib/ContentContext";
import {
  AUTH_STORAGE_KEY,
  ServiceItem,
  ProjectItem,
  ProjectCategory,
  InquiryItem,
  ICONS,
  THEMES,
} from "@/lib/content";

type AdminPanelId =
  | "panel-overview"
  | "panel-inquiries"
  | "panel-services"
  | "panel-portfolio"
  | "panel-theme"
  | "panel-branding"
  | "panel-pages"
  | "panel-contact"
  | "panel-security";

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  cad: "3D CAD Modeling",
  "sheet-metal": "Sheet Metal Design",
  assemblies: "Mechanical Assemblies",
  "product-dev": "Product Development",
};

export default function AdminPage() {
  const { content, theme, updateContent, updateTheme, resetContent } = useContent();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePanel, setActivePanel] = useState<AdminPanelId>("panel-overview");
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  // Admin editable states
  const [brandLogo, setBrandLogo] = useState<string | null>(null);
  const [brandTagline, setBrandTagline] = useState("");
  const [heroHeadline, setHeroHeadline] = useState("");
  const [heroIntro, setHeroIntro] = useState("");
  const [aboutHeroIntro, setAboutHeroIntro] = useState("");
  const [aboutMission, setAboutMission] = useState("");

  const [services, setServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState<string>("all");
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // Contact
  const [contactEmail, setContactEmail] = useState("");
  const [contactWhatsApp, setContactWhatsApp] = useState("");
  const [contactInstagram, setContactInstagram] = useState("");
  const [contactFacebook, setContactFacebook] = useState("");
  const [contactLocation, setContactLocation] = useState("");

  // Security
  const [adminUsername, setAdminUsername] = useState("admin");
  const [adminPassword, setAdminPassword] = useState("Admin@123");

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const fetchInquiries = useCallback(async () => {
    setLoadingInquiries(true);
    try {
      const res = await fetch("/api/contact", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setInquiries(Array.isArray(data) ? data : []);
      }
    } catch {
      // ignore
    } finally {
      setLoadingInquiries(false);
    }
  }, []);

  useEffect(() => {
    try {
      const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      if (storedAuth) {
        const parsed = JSON.parse(storedAuth);
        setAdminUsername(parsed.username || "admin");
        setAdminPassword(parsed.password || "Admin@123");
      }
      if (sessionStorage.getItem("mechaform_admin_session") === "1") {
        setIsLoggedIn(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    setBrandLogo(content.brandLogo);
    setBrandTagline(content.brand.tagline);
    setHeroHeadline(content.home.heroHeadline);
    setHeroIntro(content.home.heroIntro);
    setAboutHeroIntro(content.about.heroIntro);
    setAboutMission(content.about.mission);
    setServices(content.services.items.map((s) => ({ ...s, deliverables: [...s.deliverables] })));
    setProjects(
      content.projects.map((p) => ({
        ...p,
        tags: [...(p.tags || [])],
        images: [...(p.images || (p.image ? [p.image] : []))],
      }))
    );
    setContactEmail(content.contact.email);
    setContactWhatsApp(content.contact.whatsapp);
    setContactInstagram(content.contact.instagram);
    setContactFacebook(content.contact.facebook);
    setContactLocation(content.contact.location || content.brand.location);
  }, [content]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchInquiries();
    }
  }, [isLoggedIn, fetchInquiries]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser === adminUsername && loginPass === adminPassword) {
      setIsLoggedIn(true);
      setLoginError("");
      try {
        sessionStorage.setItem("mechaform_admin_session", "1");
      } catch {}
    } else {
      setLoginError("Invalid credentials. Default login: admin / Admin@123");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    try {
      sessionStorage.removeItem("mechaform_admin_session");
    } catch {}
  };

  const readFileAsDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => resolve(ev.target?.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // Service handlers
  const moveService = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= services.length) return;
    const copy = [...services];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    setServices(copy);
  };

  const handleServiceImageUpload = async (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    const updated = [...services];
    updated[index].image = dataUrl;
    setServices(updated);
  };

  const saveServices = async () => {
    await updateContent({
      ...content,
      services: {
        ...content.services,
        items: services,
      },
    });
    showToast("Services saved & synced to live site!");
  };

  // Project handlers
  const handleProjectImagesUpload = async (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const dataUrls = await Promise.all(Array.from(files).map(readFileAsDataUrl));
    const updated = [...projects];
    const existing = updated[index].images || [];
    const merged = [...existing, ...dataUrls];
    updated[index].images = merged;
    updated[index].image = merged[0] || updated[index].image;
    setProjects(updated);
  };

  const removeProjectImage = (projIdx: number, imgIdx: number) => {
    const updated = [...projects];
    const nextImages = (updated[projIdx].images || []).filter((_, i) => i !== imgIdx);
    updated[projIdx].images = nextImages;
    updated[projIdx].image = nextImages[0] || null;
    setProjects(updated);
  };

  const savePortfolio = async () => {
    await updateContent({
      ...content,
      projects,
    });
    showToast("Portfolio projects saved & published!");
  };

  // Inquiry handlers
  const updateInquiryStatus = async (id: string, status: InquiryItem["status"]) => {
    try {
      const res = await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries || []);
        showToast(`Inquiry marked as ${status.toUpperCase()}`);
      }
    } catch {
      showToast("Failed to update inquiry status");
    }
  };

  const deleteInquiry = async (id: string) => {
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries || []);
        showToast("Inquiry deleted");
      }
    } catch {
      showToast("Failed to delete inquiry");
    }
  };

  // Branding & Pages & Contact saves
  const saveBranding = async () => {
    await updateContent({
      ...content,
      brandLogo,
      brand: { ...content.brand, tagline: brandTagline },
    });
    showToast("Branding updated!");
  };

  const savePages = async () => {
    await updateContent({
      ...content,
      home: {
        ...content.home,
        heroHeadline,
        heroIntro,
      },
      about: {
        ...content.about,
        heroIntro: aboutHeroIntro,
        mission: aboutMission,
      },
    });
    showToast("Home & About content updated!");
  };

  const saveContact = async () => {
    await updateContent({
      ...content,
      brand: { ...content.brand, location: contactLocation },
      contact: {
        ...content.contact,
        email: contactEmail,
        whatsapp: contactWhatsApp,
        instagram: contactInstagram,
        facebook: contactFacebook,
        location: contactLocation,
      },
    });
    showToast("Contact & social links saved!");
  };

  const saveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({ username: adminUsername, password: adminPassword })
      );
      showToast("Admin credentials updated!");
    } catch {}
  };

  if (!isLoggedIn) {
    return (
      <div className="admin-body">
        <div className="login-screen">
          <div className="login-card">
            <div className="login-brand-wrap">
              <BrandLogo variant="dark" size="lg" customLogoUrl={content.brandLogo} />
            </div>
            <h1>Admin Dashboard</h1>
            <p className="login-sub">
              Sign in to manage Mechaform Designs services, portfolio projects, and client inquiries.
            </p>

            <form onSubmit={handleLogin}>
              <div className="admin-form-group">
                <label htmlFor="loginUser">Username</label>
                <input
                  id="loginUser"
                  type="text"
                  className="admin-input"
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
              <div className="admin-form-group">
                <label htmlFor="loginPass">Password</label>
                <input
                  id="loginPass"
                  type="password"
                  className="admin-input"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              {loginError && (
                <p style={{ color: "#DC2626", fontSize: "0.86rem", marginBottom: 12 }}>
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Log In to Dashboard
              </button>
            </form>

            <div className="login-hint">
              <div>Default Admin Credentials</div>
              <code>admin / Admin@123</code>
              <div>Change anytime inside the Security tab.</div>
            </div>

            <Link href="/" className="back-to-site">
              ← Return to Mechaform Designs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const newInquiriesCount = inquiries.filter((inq) => inq.status === "new").length;
  const filteredInquiries =
    inquiryFilter === "all"
      ? inquiries
      : inquiries.filter((inq) => inq.status === inquiryFilter);

  const navItems: { id: AdminPanelId; label: string; badge?: number }[] = [
    { id: "panel-overview", label: "Overview" },
    { id: "panel-inquiries", label: "Inquiries / Leads", badge: newInquiriesCount },
    { id: "panel-services", label: "Manage Services" },
    { id: "panel-portfolio", label: "Manage Projects" },
    { id: "panel-theme", label: "Themes & Colors" },
    { id: "panel-branding", label: "Branding & Logo" },
    { id: "panel-pages", label: "Home & About Copy" },
    { id: "panel-contact", label: "Contact & Social" },
    { id: "panel-security", label: "Security" },
  ];

  return (
    <div className="admin-body">
      {toastMessage && <div className="admin-toast">{toastMessage}</div>}

      <div className="admin-dashboard">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-brand">
            <BrandLogo variant="light" size="sm" customLogoUrl={content.brandLogo} />
          </div>

          <nav className="admin-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-btn ${activePanel === item.id ? "active" : ""}`}
                onClick={() => setActivePanel(item.id)}
              >
                <span>{item.label}</span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="admin-nav-badge">{item.badge}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="admin-sidebar-footer">
            <Link
              href="/"
              target="_blank"
              className="btn btn-outline-light btn-sm"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <span>View Live Site</span>
              <ExternalLink size={14} />
            </Link>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={handleLogout}
            >
              <LogOut size={14} />
              <span>Log Out</span>
            </button>
          </div>
        </aside>

        <main className="admin-main">
          {/* OVERVIEW */}
          {activePanel === "panel-overview" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Dashboard Overview</h2>
                  <p className="admin-lead">
                    Changes saved here persist to disk and reflect immediately across the live Mechaform Designs website.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-slate btn-sm"
                  onClick={async () => {
                    await resetContent();
                    showToast("Site content reset to defaults");
                  }}
                >
                  <RotateCcw size={14} />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="admin-stats-row">
                <div className="admin-stat-box">
                  <span className="v">{content.services.items.length}</span>
                  <span className="l">Active Services</span>
                </div>
                <div className="admin-stat-box">
                  <span className="v">{content.projects.length}</span>
                  <span className="l">Portfolio Projects</span>
                </div>
                <div className="admin-stat-box">
                  <span className="v">{inquiries.length}</span>
                  <span className="l">Total Inquiries</span>
                </div>
                <div className="admin-stat-box">
                  <span className="v">{newInquiriesCount}</span>
                  <span className="l">New Unread Leads</span>
                </div>
              </div>

              <div className="admin-card">
                <div className="admin-card-head">
                  <strong>Quick Actions</strong>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setActivePanel("panel-inquiries")}
                  >
                    Review Client Inquiries ({newInquiriesCount} New)
                  </button>
                  <button
                    type="button"
                    className="btn btn-slate btn-sm"
                    onClick={() => setActivePanel("panel-services")}
                  >
                    Add or Reorder Services
                  </button>
                  <button
                    type="button"
                    className="btn btn-slate btn-sm"
                    onClick={() => setActivePanel("panel-portfolio")}
                  >
                    Manage Portfolio Projects
                  </button>
                  <button
                    type="button"
                    className="btn btn-slate btn-sm"
                    onClick={() => setActivePanel("panel-theme")}
                  >
                    <Palette size={14} />
                    <span>Switch Site &amp; Admin Theme</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* INQUIRIES / LEADS */}
          {activePanel === "panel-inquiries" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Client Inquiries &amp; Quote Requests</h2>
                  <p className="admin-lead">
                    Submissions from the Contact / Get a Quote page are stored in real time.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-slate btn-sm"
                  onClick={fetchInquiries}
                  disabled={loadingInquiries}
                >
                  <RefreshCw size={14} />
                  <span>{loadingInquiries ? "Refreshing..." : "Refresh"}</span>
                </button>
              </div>

              <div className="mf-filter-bar" style={{ marginBottom: 20 }}>
                {["all", "new", "reviewed", "quoted", "archived"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`mf-filter-btn ${inquiryFilter === st ? "active" : ""}`}
                    onClick={() => setInquiryFilter(st)}
                  >
                    {st.charAt(0).toUpperCase() + st.slice(1)}
                  </button>
                ))}
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="admin-card" style={{ textAlign: "center", padding: 40 }}>
                  <p style={{ color: "#4A5B75" }}>
                    No inquiries found for this filter. Submit a test quote on the Contact page to see it appear here.
                  </p>
                </div>
              ) : (
                filteredInquiries.map((inq) => (
                  <div className="admin-card" key={inq.id}>
                    <div className="admin-card-head">
                      <div>
                        <strong style={{ fontSize: "1.05rem", marginRight: 10 }}>
                          {inq.name}
                        </strong>
                        <span className={`admin-status-pill ${inq.status}`}>
                          {inq.status}
                        </span>
                      </div>
                      <div className="admin-card-actions">
                        <select
                          className="admin-input"
                          style={{ width: "auto", padding: "5px 10px", fontSize: "0.82rem" }}
                          value={inq.status}
                          onChange={(e) =>
                            updateInquiryStatus(
                              inq.id,
                              e.target.value as InquiryItem["status"]
                            )
                          }
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="quoted">Quoted</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          className="admin-mini-btn danger"
                          onClick={() => deleteInquiry(inq.id)}
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </div>

                    <div className="admin-grid-2" style={{ marginBottom: 12, fontSize: "0.9rem" }}>
                      <div>
                        <b>Email:</b> {inq.email}
                      </div>
                      <div>
                        <b>Service:</b> {inq.service}
                      </div>
                      <div>
                        <b>Company:</b> {inq.company || "—"}
                      </div>
                      <div>
                        <b>Phone / WhatsApp:</b> {inq.phone || "—"}
                      </div>
                      <div>
                        <b>Budget:</b> {inq.budget || "Not specified"}
                      </div>
                      <div>
                        <b>Timeline:</b> {inq.timeline || "Flexible"}
                      </div>
                    </div>

                    <div
                      style={{
                        background: "#F4F7FB",
                        padding: "12px 14px",
                        borderRadius: 9,
                        fontSize: "0.92rem",
                        color: "#1E293B",
                      }}
                    >
                      {inq.message}
                    </div>
                    <div
                      className="mono"
                      style={{ fontSize: "0.74rem", color: "#64748B", marginTop: 8 }}
                    >
                      Received: {new Date(inq.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* MANAGE SERVICES */}
          {activePanel === "panel-services" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Manage Services</h2>
                  <p className="admin-lead">
                    Add, edit, reorder, or delete services displayed on the Home and Services pages.
                  </p>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-slate btn-sm"
                    onClick={() =>
                      setServices([
                        ...services,
                        {
                          id: `svc-${Date.now()}`,
                          icon: "modeling",
                          image: null,
                          title: "New Engineering Service",
                          desc: "Describe the CAD or mechanical engineering scope.",
                          deliverables: ["3D CAD Deliverable", "Manufacturing Drawing"],
                          turnaround: "3–5 Business Days",
                          price: "Custom Quote",
                          cta: "Request Service",
                        },
                      ])
                    }
                  >
                    <Plus size={15} />
                    <span>Add Service</span>
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={saveServices}>
                    Save Services
                  </button>
                </div>
              </div>

              {services.map((svc, idx) => (
                <div className="admin-card" key={svc.id}>
                  <div className="admin-card-head">
                    <strong>
                      Service #{idx + 1}: {svc.title}
                    </strong>
                    <div className="admin-card-actions">
                      <button
                        type="button"
                        className="admin-mini-btn"
                        disabled={idx === 0}
                        onClick={() => moveService(idx, -1)}
                        title="Move Up"
                      >
                        <ArrowUp size={13} /> Up
                      </button>
                      <button
                        type="button"
                        className="admin-mini-btn"
                        disabled={idx === services.length - 1}
                        onClick={() => moveService(idx, 1)}
                        title="Move Down"
                      >
                        <ArrowDown size={13} /> Down
                      </button>
                      <button
                        type="button"
                        className="admin-mini-btn danger"
                        onClick={() =>
                          setServices(services.filter((_, i) => i !== idx))
                        }
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>

                  <div className="admin-grid-2" style={{ marginBottom: 12 }}>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Service Title</label>
                      <input
                        className="admin-input"
                        value={svc.title}
                        onChange={(e) => {
                          const updated = [...services];
                          updated[idx].title = e.target.value;
                          setServices(updated);
                        }}
                      />
                    </div>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Icon Style</label>
                      <select
                        className="admin-input"
                        value={svc.icon}
                        onChange={(e) => {
                          const updated = [...services];
                          updated[idx].icon = e.target.value;
                          setServices(updated);
                        }}
                      >
                        {Object.keys(ICONS).map((iconKey) => (
                          <option key={iconKey} value={iconKey}>
                            {iconKey}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label>Description</label>
                    <textarea
                      className="admin-input"
                      rows={2}
                      value={svc.desc}
                      onChange={(e) => {
                        const updated = [...services];
                        updated[idx].desc = e.target.value;
                        setServices(updated);
                      }}
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Key Features / Deliverables (one per line)</label>
                    <textarea
                      className="admin-input"
                      rows={3}
                      value={svc.deliverables.join("\n")}
                      onChange={(e) => {
                        const updated = [...services];
                        updated[idx].deliverables = e.target.value
                          .split("\n")
                          .map((l) => l.trim())
                          .filter(Boolean);
                        setServices(updated);
                      }}
                    />
                  </div>

                  <div className="admin-grid-2">
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Pricing Label</label>
                      <input
                        className="admin-input"
                        value={svc.price}
                        onChange={(e) => {
                          const updated = [...services];
                          updated[idx].price = e.target.value;
                          setServices(updated);
                        }}
                      />
                    </div>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Turnaround &amp; CTA</label>
                      <div style={{ display: "flex", gap: 8 }}>
                        <input
                          className="admin-input"
                          placeholder="Turnaround"
                          value={svc.turnaround || ""}
                          onChange={(e) => {
                            const updated = [...services];
                            updated[idx].turnaround = e.target.value;
                            setServices(updated);
                          }}
                        />
                        <input
                          className="admin-input"
                          placeholder="CTA Label"
                          value={svc.cta}
                          onChange={(e) => {
                            const updated = [...services];
                            updated[idx].cta = e.target.value;
                            setServices(updated);
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 12 }}>
                    <label style={{ fontSize: "0.84rem", fontWeight: 600 }}>
                      Custom Icon/Image (optional):
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleServiceImageUpload(idx, e)}
                    />
                    {svc.image && (
                      <button
                        type="button"
                        className="admin-mini-btn danger"
                        onClick={() => {
                          const updated = [...services];
                          updated[idx].image = null;
                          setServices(updated);
                        }}
                      >
                        Clear Image
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* MANAGE PROJECTS */}
          {activePanel === "panel-portfolio" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Manage Portfolio Projects</h2>
                  <p className="admin-lead">
                    Add, edit, or remove case studies, client metadata, tags, and multiple project renders.
                  </p>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-slate btn-sm"
                    onClick={() =>
                      setProjects([
                        {
                          id: `proj-${Date.now()}`,
                          category: "cad",
                          categoryLabel: "3D CAD Modeling",
                          title: "New CAD Project",
                          client: "Industrial Client",
                          desc: "Short summary shown on portfolio cards.",
                          full: "Detailed engineering case study shown inside the project lightbox.",
                          software: "SolidWorks",
                          type: "3D Modeling",
                          output: "SLDPRT + STEP + 2D Drawing",
                          tags: ["SolidWorks", "DFM"],
                          image: null,
                          images: [],
                          featured: true,
                          year: "2026",
                        },
                        ...projects,
                      ])
                    }
                  >
                    <Plus size={15} />
                    <span>Add Project</span>
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={savePortfolio}>
                    Save Projects
                  </button>
                </div>
              </div>

              {projects.map((p, idx) => (
                <div className="admin-card" key={p.id}>
                  <div className="admin-card-head">
                    <strong>
                      Project #{idx + 1}: {p.title}
                    </strong>
                    <div className="admin-card-actions">
                      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.84rem" }}>
                        <input
                          type="checkbox"
                          checked={p.featured}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].featured = e.target.checked;
                            setProjects(updated);
                          }}
                        />
                        Featured on Home
                      </label>
                      <button
                        type="button"
                        className="admin-mini-btn danger"
                        onClick={() =>
                          setProjects(projects.filter((_, i) => i !== idx))
                        }
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>

                  <div className="admin-grid-2" style={{ marginBottom: 12 }}>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Project Title</label>
                      <input
                        className="admin-input"
                        value={p.title}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].title = e.target.value;
                          setProjects(updated);
                        }}
                      />
                    </div>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Category</label>
                      <select
                        className="admin-input"
                        value={p.category}
                        onChange={(e) => {
                          const val = e.target.value as ProjectCategory;
                          const updated = [...projects];
                          updated[idx].category = val;
                          updated[idx].categoryLabel = CATEGORY_LABELS[val];
                          setProjects(updated);
                        }}
                      >
                        <option value="cad">3D CAD Modeling</option>
                        <option value="sheet-metal">Sheet Metal Design</option>
                        <option value="assemblies">Mechanical Assemblies</option>
                        <option value="product-dev">Product Development</option>
                      </select>
                    </div>
                  </div>

                  <div className="admin-grid-2" style={{ marginBottom: 12 }}>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Client Name</label>
                      <input
                        className="admin-input"
                        value={p.client}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].client = e.target.value;
                          setProjects(updated);
                        }}
                      />
                    </div>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Tags (comma-separated)</label>
                      <input
                        className="admin-input"
                        value={(p.tags || []).join(", ")}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].tags = e.target.value
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean);
                          setProjects(updated);
                        }}
                      />
                    </div>
                  </div>

                  <div className="admin-grid-2" style={{ marginBottom: 12 }}>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Software Used</label>
                      <input
                        className="admin-input"
                        value={p.software}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].software = e.target.value;
                          setProjects(updated);
                        }}
                      />
                    </div>
                    <div className="admin-form-group" style={{ marginBottom: 0 }}>
                      <label>Output Deliverables</label>
                      <input
                        className="admin-input"
                        value={p.output}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].output = e.target.value;
                          setProjects(updated);
                        }}
                      />
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label>Short Card Description</label>
                    <textarea
                      className="admin-input"
                      rows={2}
                      value={p.desc}
                      onChange={(e) => {
                        const updated = [...projects];
                        updated[idx].desc = e.target.value;
                        setProjects(updated);
                      }}
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Full Case Study Details</label>
                    <textarea
                      className="admin-input"
                      rows={3}
                      value={p.full}
                      onChange={(e) => {
                        const updated = [...projects];
                        updated[idx].full = e.target.value;
                        setProjects(updated);
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: 6 }}>
                      Project Images (supports multiple images)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handleProjectImagesUpload(idx, e)}
                    />
                    {p.images && p.images.length > 0 && (
                      <div className="admin-thumb-gallery">
                        {p.images.map((imgUrl, imgIdx) => (
                          <div className="admin-thumb-item" key={imgIdx}>
                            <img src={imgUrl} alt={`Project ${idx + 1} image ${imgIdx + 1}`} />
                            <button
                              type="button"
                              className="admin-thumb-remove"
                              onClick={() => removeProjectImage(idx, imgIdx)}
                              title="Remove image"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* THEMES & COLORS */}
          {activePanel === "panel-theme" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Themes &amp; Color Palettes</h2>
                  <p className="admin-lead">
                    Click any theme below to instantly update BOTH the entire public website and this Admin Dashboard.
                  </p>
                </div>
              </div>

              <div className="admin-theme-grid">
                {Object.entries(THEMES).map(([tKey, tData]) => {
                  const isActive = theme === tKey;
                  return (
                    <button
                      type="button"
                      key={tKey}
                      className={`admin-theme-card ${isActive ? "active" : ""}`}
                      onClick={() => {
                        updateTheme(tKey);
                        showToast(`Theme switched to ${tData.label}!`);
                      }}
                    >
                      <div className="admin-theme-swatches">
                        <span
                          className="admin-theme-swatch"
                          style={{ background: tData.vars["--navy-deep"] }}
                          title="Primary"
                        />
                        <span
                          className="admin-theme-swatch"
                          style={{ background: tData.vars["--accent-blue"] }}
                          title="Accent"
                        />
                        <span
                          className="admin-theme-swatch"
                          style={{ background: tData.vars["--accent-cyan"] }}
                          title="Highlight"
                        />
                        <span
                          className="admin-theme-swatch"
                          style={{ background: tData.vars["--surface-white"] }}
                          title="Surface"
                        />
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                          marginBottom: 6,
                        }}
                      >
                        <strong style={{ fontSize: "1.02rem", color: "var(--ink-dark)" }}>
                          {tData.label}
                        </strong>
                        {isActive && (
                          <span
                            className="mono"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              fontSize: "0.72rem",
                              padding: "3px 8px",
                              borderRadius: 999,
                              background: "var(--accent-blue)",
                              color: "#FFFFFF",
                            }}
                          >
                            <Check size={12} /> ACTIVE
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: "0.86rem", color: "var(--ink-muted)", margin: 0 }}>
                        {tData.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* BRANDING */}
          {activePanel === "panel-branding" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Branding &amp; Logo</h2>
                  <p className="admin-lead">
                    Customize the company tagline or upload a custom logo override.
                  </p>
                </div>
              </div>

              <div className="admin-card">
                <div className="admin-form-group">
                  <label>Upload Custom Logo (optional — leave blank for geometric SVG mark)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setBrandLogo(await readFileAsDataUrl(file));
                    }}
                  />
                  {brandLogo && (
                    <button
                      type="button"
                      className="admin-mini-btn danger"
                      style={{ marginTop: 10 }}
                      onClick={() => setBrandLogo(null)}
                    >
                      Restore Default Geometric SVG Logo
                    </button>
                  )}
                </div>

                <div className="admin-form-group">
                  <label>Company Tagline</label>
                  <input
                    className="admin-input"
                    value={brandTagline}
                    onChange={(e) => setBrandTagline(e.target.value)}
                  />
                </div>

                <button type="button" className="btn btn-primary" onClick={saveBranding}>
                  Save Branding
                </button>
              </div>
            </section>
          )}

          {/* HOME & ABOUT COPY */}
          {activePanel === "panel-pages" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Home &amp; About Copy</h2>
                  <p className="admin-lead">Update headlines and company story copy.</p>
                </div>
              </div>

              <div className="admin-card">
                <div className="admin-form-group">
                  <label>Home Hero Headline</label>
                  <input
                    className="admin-input"
                    value={heroHeadline}
                    onChange={(e) => setHeroHeadline(e.target.value)}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Home Hero Introduction</label>
                  <textarea
                    className="admin-input"
                    rows={3}
                    value={heroIntro}
                    onChange={(e) => setHeroIntro(e.target.value)}
                  />
                </div>
                <div className="admin-form-group">
                  <label>About Page Intro</label>
                  <textarea
                    className="admin-input"
                    rows={3}
                    value={aboutHeroIntro}
                    onChange={(e) => setAboutHeroIntro(e.target.value)}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Mission Statement</label>
                  <textarea
                    className="admin-input"
                    rows={3}
                    value={aboutMission}
                    onChange={(e) => setAboutMission(e.target.value)}
                  />
                </div>

                <button type="button" className="btn btn-primary" onClick={savePages}>
                  Save Page Copy
                </button>
              </div>
            </section>
          )}

          {/* CONTACT & SOCIAL */}
          {activePanel === "panel-contact" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Contact &amp; Social Profiles</h2>
                  <p className="admin-lead">
                    Synced to the Footer and Contact / Quote page.
                  </p>
                </div>
              </div>

              <div className="admin-card">
                <div className="admin-grid-2">
                  <div className="admin-form-group">
                    <label>Email Address</label>
                    <input
                      className="admin-input"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>WhatsApp Number</label>
                    <input
                      className="admin-input"
                      value={contactWhatsApp}
                      onChange={(e) => setContactWhatsApp(e.target.value)}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Instagram URL</label>
                    <input
                      className="admin-input"
                      value={contactInstagram}
                      onChange={(e) => setContactInstagram(e.target.value)}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Facebook URL</label>
                    <input
                      className="admin-input"
                      value={contactFacebook}
                      onChange={(e) => setContactFacebook(e.target.value)}
                    />
                  </div>
                </div>
                <div className="admin-form-group">
                  <label>Location / Service Coverage</label>
                  <input
                    className="admin-input"
                    value={contactLocation}
                    onChange={(e) => setContactLocation(e.target.value)}
                  />
                </div>
                <button type="button" className="btn btn-primary" onClick={saveContact}>
                  Save Contact Information
                </button>
              </div>
            </section>
          )}

          {/* SECURITY */}
          {activePanel === "panel-security" && (
            <section>
              <div className="admin-header-bar">
                <div>
                  <h2>Admin Security</h2>
                  <p className="admin-lead">Update your dashboard login credentials.</p>
                </div>
              </div>

              <form onSubmit={saveSecurity} className="admin-card">
                <div className="admin-grid-2">
                  <div className="admin-form-group">
                    <label htmlFor="sec-user">Admin Username</label>
                    <input
                      id="sec-user"
                      className="admin-input"
                      value={adminUsername}
                      onChange={(e) => setAdminUsername(e.target.value)}
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label htmlFor="sec-pass">Admin Password</label>
                    <input
                      id="sec-pass"
                      type="password"
                      className="admin-input"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">
                  Update Credentials
                </button>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
