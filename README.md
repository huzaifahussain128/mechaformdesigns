# Mechaform Designs — Mechanical Engineering & 3D CAD Platform

A full-stack mechanical engineering service platform, interactive 3D CAD portfolio, and protected Admin CMS built for **Mechaform Designs** (`@mechaform_design`).

---

## Key Features

- **Interactive 3D CAD Hero Viewport:** Powered by Three.js with real-time **Solid + Edge**, **Wireframe**, and **Exploded** assembly modes, drag-to-orbit controls, and live theme color synchronization.
- **Dynamic Blue-Centric Theme System:** Switch between **6 full-site + Admin Dashboard themes** (*Royal Navy & Cyan*, *Midnight Cobalt*, *Emerald Cyber CAD*, *Obsidian & Amber*, *Deep Indigo & Violet*, and *Full Dark Cyber Navy*) in real time from `/admin`.
- **Dynamic Public Pages:**
  - **Home (`/`):** Hero with lazy-loaded 3D CAD centerpiece, animated stats, featured services, highlighted projects, 4-step DFM workflow, and Quote CTA.
  - **About Us (`/about`):** Company story, engineering mission, core manufacturing strengths, and credentials.
  - **Services (`/services`):** Admin-managed engineering services with deliverables breakdown, specification modal, and *"Request This Service"* deep links.
  - **Projects / Portfolio (`/portfolio`):** Filterable gallery (*3D CAD Modeling*, *Sheet Metal Design*, *Mechanical Assemblies*, *Product Development*) with multi-image case study lightbox.
  - **Contact / Get a Quote (`/contact`):** Interactive project inquiry form saved directly to the backend and Admin Dashboard, plus WhatsApp, email, Instagram, and Facebook links.
- **Protected Admin Dashboard (`/admin`):**
  - Default credentials: `admin` / `Admin@123` (editable in the **Security** tab).
  - Manage Services (add, edit, reorder, upload custom icon/image, delete).
  - Manage Projects (add, edit, delete, upload multiple images, tags, client, featured toggle).
  - Manage Client Inquiries / Leads (view, filter by status, update status, delete).
  - Live Theme Switcher, Branding/Logo customization, Page Copy, and Contact/Social controls.
- **All-Device Responsive & Optimized:** Tuned for iPhone (safe-area insets, `16px` mobile input sizing to prevent Safari auto-zoom), Android, tablets, and laptops.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript
- **3D Visuals:** Three.js (`three`)
- **Icons:** Lucide React (`lucide-react`)
- **API & Persistence:** Next.js Route Handlers (`/api/content`, `/api/contact`) with JSON storage (`data/site-content.json`, `data/inquiries.json`) + `localStorage` client sync
- **Optional Python Backend:** `backend/app.py` (Python `http.server` on port `8000`)

---

## Project Structure

```text
mechaformdesigns/
├── app/
│   ├── about/page.tsx          # About Us page
│   ├── admin/page.tsx          # Protected Admin Dashboard CMS
│   ├── api/
│   │   ├── contact/route.ts    # Inquiries CRUD API
│   │   └── content/route.ts    # Site content & theme persistence API
│   ├── contact/page.tsx        # Contact & Quote request page
│   ├── portfolio/page.tsx      # Filterable CAD portfolio & lightbox
│   ├── services/page.tsx       # Dynamic services & spec modal
│   ├── admin.css               # Theme-aware Admin Dashboard styles
│   ├── globals.css             # Theme-aware public site design system
│   ├── layout.tsx              # Root layout & responsive viewport config
│   ├── not-found.tsx           # Custom 404 page
│   └── page.tsx                # Home page
├── backend/
│   └── app.py                  # Optional Python backend (port 8000)
├── components/
│   ├── BrandLogo.tsx           # Geometric SVG logo mark & wordmark
│   ├── ContactForm.tsx         # Quote inquiry form
│   ├── Footer.tsx              # Site footer
│   ├── HeroCadScene.tsx        # Interactive Three.js 3D CAD rotor viewport
│   ├── Navbar.tsx              # Responsive navbar & mobile drawer
│   ├── ProjectLightbox.tsx     # Multi-image project case study modal
│   ├── ServiceDetailModal.tsx  # Service specs modal
│   ├── StatCard.tsx            # Animated metrics counter
│   └── TiltCard.tsx            # Hardware-accelerated 3D hover card
├── lib/
│   ├── content.ts              # Types, themes, and default Mechaform data
│   └── ContentContext.tsx      # Client state + API/localStorage sync
├── public/
│   └── icon.svg                # Brand favicon
├── next.config.mjs
├── package.json
└── tsconfig.json
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Production Mode (Fastest)
```bash
npm run build
npm run start
```

### 3. Or Run in Development Mode
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Optional Python Backend
```bash
python backend/app.py
```
Runs on [http://127.0.0.1:8000](http://127.0.0.1:8000).

---

## Admin Access

- **URL:** `/admin`
- **Default Username:** `admin`
- **Default Password:** `Admin@123`

Change your credentials after signing in via the **Security** tab inside the Admin Dashboard.
