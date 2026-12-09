# Mechaform Designs — Mechanical Engineering & 3D CAD Platform

A full-stack service company website, 3D interactive CAD portfolio, and protected Admin CMS built for **Mechaform Designs** (`@mechaform_design`).

## Tech Stack
- **Frontend:** Next.js 15 (App Router), React 19, TypeScript
- **3D Visuals:** Three.js interactive CAD wireframe/solid/exploded assembly viewport + 3D tilt hover cards
- **Styling:** Custom Blue-Centric Design System (`#0A192F` / `#0F294A` Navy, `#007BFF` / `#00C6FF` Electric Cyan, `#FFFFFF` & `#F4F7FB` Surfaces)
- **API & Persistence:** Next.js Route Handlers (`/api/content`, `/api/contact`) + JSON persistence (`data/site-content.json`, `data/inquiries.json`) + `localStorage` fallback
- **Optional Python Backend:** `backend/app.py` (mirrors reference repo architecture on port `8000`)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Optional Python Backend
```bash
python backend/app.py
```

## Admin Dashboard (`/admin`)
- **Default Username:** `admin`
- **Default Password:** `Admin@123`
- **Capabilities:** Manage Services (add, edit, reorder, delete), Manage Portfolio Projects (add, edit, delete, multi-image uploads, tags, client), View/Update/Delete Client Inquiries, Branding, Copy, Contact, and Security credentials.
