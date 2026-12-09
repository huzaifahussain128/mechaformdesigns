export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  image?: string | null;
  title: string;
  desc: string;
  deliverables: string[];
  turnaround?: string;
  price: string;
  cta: string;
}

export type ProjectCategory = "cad" | "sheet-metal" | "assemblies" | "product-dev";

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  client: string;
  desc: string;
  full: string;
  software: string;
  type: string;
  output: string;
  tags: string[];
  image: string | null;
  images: string[];
  featured: boolean;
  year?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  desc: string;
}

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  status: "new" | "reviewed" | "quoted" | "archived";
  createdAt: string;
}

export interface SiteContent {
  brandLogo: string | null;
  brand: {
    name: string;
    title: string;
    tagline: string;
    location: string;
  };
  home: {
    heroBadge: string;
    heroHeadline: string;
    heroIntro: string;
    stats: Stat[];
    processSteps: ProcessStep[];
  };
  about: {
    heroIntro: string;
    mission: string;
    story: string[];
    storyClosing: string;
    strengths: { title: string; desc: string }[];
  };
  services: {
    heroIntro: string;
    items: ServiceItem[];
  };
  portfolio: {
    intro: string;
  };
  projects: ProjectItem[];
  awards: AwardItem[];
  contact: {
    email: string;
    whatsapp: string;
    instagram: string;
    facebook: string;
    linkedin: string;
    location: string;
  };
  theme: string;
}

function svgUri(inner: string, viewBox: string = "0 0 640 420"): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${inner}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const BLUEPRINT_GRID =
  '<defs>' +
  '<pattern id="g" width="32" height="32" patternUnits="userSpaceOnUse">' +
  '<path d="M 32 0 L 0 0 0 32" fill="none" stroke="#00C6FF" stroke-opacity="0.12" stroke-width="0.8"/>' +
  '</pattern>' +
  '<linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">' +
  '<stop offset="0%" stop-color="#0A192F"/>' +
  '<stop offset="100%" stop-color="#0F294A"/>' +
  '</linearGradient>' +
  '</defs>' +
  '<rect width="640" height="420" fill="url(#bgGrad)"/>' +
  '<rect width="640" height="420" fill="url(#g)"/>';

export const PLACEHOLDER_CAD = svgUri(
  BLUEPRINT_GRID +
    '<rect x="24" y="24" width="592" height="372" rx="10" fill="none" stroke="#00C6FF" stroke-opacity="0.25" stroke-width="1"/>' +
    '<polygon points="320,90 450,158 450,275 320,342 190,275 190,158" fill="#0F294A" fill-opacity="0.85" stroke="#00C6FF" stroke-width="2"/>' +
    '<polyline points="190,158 320,225 450,158" fill="none" stroke="#007BFF" stroke-width="2"/>' +
    '<line x1="320" y1="225" x2="320" y2="342" stroke="#007BFF" stroke-width="2"/>' +
    '<ellipse cx="320" cy="158" rx="54" ry="26" fill="none" stroke="#00C6FF" stroke-width="1.8" stroke-dasharray="5 4"/>' +
    '<circle cx="320" cy="245" r="24" fill="#0A192F" stroke="#00C6FF" stroke-width="2"/>' +
    '<text x="42" y="54" font-family="monospace" font-size="12" fill="#00C6FF">CAD-01 // SOLIDWORKS 3D PART</text>' +
    '<text x="42" y="378" font-family="monospace" font-size="11" fill="#94B3D8">TOL: ±0.02 MM · STEP / SLDPRT</text>'
);

export const PLACEHOLDER_SHEETMETAL = svgUri(
  BLUEPRINT_GRID +
    '<rect x="24" y="24" width="592" height="372" rx="10" fill="none" stroke="#00C6FF" stroke-opacity="0.25" stroke-width="1"/>' +
    '<path d="M160 280 L160 135 L250 95 L460 95 L460 240 L370 280 Z" fill="#0F294A" fill-opacity="0.85" stroke="#00C6FF" stroke-width="2"/>' +
    '<polyline points="160,135 370,135 460,95" fill="none" stroke="#007BFF" stroke-width="2"/>' +
    '<line x1="370" y1="135" x2="370" y2="280" stroke="#007BFF" stroke-width="2"/>' +
    '<rect x="200" y="168" width="120" height="72" rx="4" fill="#0A192F" stroke="#00C6FF" stroke-width="1.6"/>' +
    '<circle cx="415" cy="185" r="10" fill="none" stroke="#00C6FF" stroke-width="1.6"/>' +
    '<circle cx="415" cy="225" r="10" fill="none" stroke="#00C6FF" stroke-width="1.6"/>' +
    '<text x="42" y="54" font-family="monospace" font-size="12" fill="#00C6FF">SM-02 // SHEET METAL ENCLOSURE</text>' +
    '<text x="42" y="378" font-family="monospace" font-size="11" fill="#94B3D8">K-FACTOR 0.44 · DXF FLAT PATTERN</text>'
);

export const PLACEHOLDER_ASSEMBLY = svgUri(
  BLUEPRINT_GRID +
    '<rect x="24" y="24" width="592" height="372" rx="10" fill="none" stroke="#00C6FF" stroke-opacity="0.25" stroke-width="1"/>' +
    '<circle cx="265" cy="215" r="78" fill="#0F294A" fill-opacity="0.85" stroke="#00C6FF" stroke-width="2"/>' +
    '<circle cx="265" cy="215" r="46" fill="none" stroke="#007BFF" stroke-width="1.6" stroke-dasharray="6 4"/>' +
    '<circle cx="265" cy="215" r="20" fill="#0A192F" stroke="#00C6FF" stroke-width="2"/>' +
    '<circle cx="385" cy="165" r="52" fill="#0F294A" fill-opacity="0.9" stroke="#00C6FF" stroke-width="2"/>' +
    '<circle cx="385" cy="165" r="18" fill="#0A192F" stroke="#007BFF" stroke-width="2"/>' +
    '<line x1="265" y1="215" x2="385" y2="165" stroke="#00C6FF" stroke-width="1.4" stroke-dasharray="4 4"/>' +
    '<text x="42" y="54" font-family="monospace" font-size="12" fill="#00C6FF">ASM-03 // MULTI-PART ASSEMBLY</text>' +
    '<text x="42" y="378" font-family="monospace" font-size="11" fill="#94B3D8">INTERFERENCE CHECKED · SLDASM + BOM</text>'
);

export const PLACEHOLDER_PRODUCT = svgUri(
  BLUEPRINT_GRID +
    '<rect x="24" y="24" width="592" height="372" rx="10" fill="none" stroke="#00C6FF" stroke-opacity="0.25" stroke-width="1"/>' +
    '<rect x="180" y="120" width="280" height="175" rx="22" fill="#0F294A" fill-opacity="0.88" stroke="#00C6FF" stroke-width="2"/>' +
    '<rect x="208" y="146" width="150" height="122" rx="10" fill="#0A192F" stroke="#007BFF" stroke-width="1.8"/>' +
    '<circle cx="408" cy="182" r="22" fill="none" stroke="#00C6FF" stroke-width="2"/>' +
    '<circle cx="408" cy="240" r="14" fill="none" stroke="#00C6FF" stroke-width="1.8"/>' +
    '<text x="42" y="54" font-family="monospace" font-size="12" fill="#00C6FF">PRD-04 // PRODUCT DEVELOPMENT &amp; DFM</text>' +
    '<text x="42" y="378" font-family="monospace" font-size="11" fill="#94B3D8">CNC / INJECTION MOLD READY · PROTOTYPE</text>'
);

export const CATEGORY_PLACEHOLDER: Record<ProjectCategory, string> = {
  cad: PLACEHOLDER_CAD,
  "sheet-metal": PLACEHOLDER_SHEETMETAL,
  assemblies: PLACEHOLDER_ASSEMBLY,
  "product-dev": PLACEHOLDER_PRODUCT,
};

export const ICONS: Record<string, string> = {
  modeling:
    '<path d="M12 2 L21 7 V17 L12 22 L3 17 V7 Z"/><path d="M3 7 L12 12 L21 7"/><path d="M12 12 V22"/>',
  sheetmetal:
    '<path d="M4 4 H16 V10 H20 V20 H8 V14 H4 Z"/><path d="M16 4 L20 10" stroke-dasharray="2 2"/>',
  assembly:
    '<circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="12" cy="18" r="3"/><path d="M9 9 L11 16 M15 9 L13 16 M10 7 H14"/>',
  drawings:
    '<rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M7 8 H17 M7 12 H13 M7 16 H15"/>',
  product:
    '<path d="M3 12 L9 6 L15 12 L21 6"/><path d="M3 18 L9 12 L15 18 L21 12"/>',
  conversion:
    '<path d="M4 4 H12 V12 H4 Z"/><path d="M14 6 H20 M14 10 H20 M14 14 H20"/><path d="M6 14 L6 20 M4 17 L8 17"/>',
  generic:
    '<circle cx="12" cy="12" r="9"/><path d="M12 7 V12 L15 15"/>',
};

export interface ThemeDefinition {
  label: string;
  description: string;
  mode: "light-surface" | "dark-surface";
  vars: Record<string, string>;
}

export const THEMES: Record<string, ThemeDefinition> = {
  "royal-blueprint": {
    label: "Royal Navy & Cyan",
    description: "Deep royal navy with electric cyan & crisp white surfaces.",
    mode: "light-surface",
    vars: {
      "--navy-deep": "#0A192F",
      "--navy-mid": "#0F294A",
      "--navy-light": "#173A67",
      "--accent-blue": "#007BFF",
      "--accent-cyan": "#00C6FF",
      "--accent-ink": "#061326",
      "--surface-white": "#FFFFFF",
      "--surface-slate": "#F4F7FB",
      "--surface-border": "#E1E8F2",
      "--ink-dark": "#0A192F",
      "--ink-muted": "#4A5B75",
    },
  },
  "midnight-cobalt": {
    label: "Midnight Cobalt",
    description: "Ultra-deep cobalt with vibrant sky blue accents.",
    mode: "light-surface",
    vars: {
      "--navy-deep": "#071024",
      "--navy-mid": "#0E1F42",
      "--navy-light": "#163063",
      "--accent-blue": "#2563EB",
      "--accent-cyan": "#38BDF8",
      "--accent-ink": "#041022",
      "--surface-white": "#FFFFFF",
      "--surface-slate": "#F1F5F9",
      "--surface-border": "#DDE5F0",
      "--ink-dark": "#0B1528",
      "--ink-muted": "#475569",
    },
  },
  "emerald-cad": {
    label: "Emerald Cyber CAD",
    description: "Precision dark teal-green paired with vibrant emerald mint.",
    mode: "light-surface",
    vars: {
      "--navy-deep": "#071E1B",
      "--navy-mid": "#0C2E29",
      "--navy-light": "#13423B",
      "--accent-blue": "#059669",
      "--accent-cyan": "#34D399",
      "--accent-ink": "#041B15",
      "--surface-white": "#FFFFFF",
      "--surface-slate": "#F2FBF7",
      "--surface-border": "#D7EDE4",
      "--ink-dark": "#082420",
      "--ink-muted": "#42635B",
    },
  },
  "obsidian-amber": {
    label: "Obsidian & Amber",
    description: "Industrial charcoal steel with high-contrast engineering amber.",
    mode: "light-surface",
    vars: {
      "--navy-deep": "#12151C",
      "--navy-mid": "#1B202B",
      "--navy-light": "#262D3C",
      "--accent-blue": "#EA580C",
      "--accent-cyan": "#FF9F1C",
      "--accent-ink": "#1A0D02",
      "--surface-white": "#FFFFFF",
      "--surface-slate": "#F7F6F3",
      "--surface-border": "#E5E2DC",
      "--ink-dark": "#151821",
      "--ink-muted": "#555B6B",
    },
  },
  "slate-violet": {
    label: "Deep Indigo & Violet",
    description: "Modern dark indigo studio palette with electric violet highlights.",
    mode: "light-surface",
    vars: {
      "--navy-deep": "#130F26",
      "--navy-mid": "#1E183C",
      "--navy-light": "#2B2254",
      "--accent-blue": "#6D28D9",
      "--accent-cyan": "#A78BFA",
      "--accent-ink": "#14092A",
      "--surface-white": "#FFFFFF",
      "--surface-slate": "#F6F4FC",
      "--surface-border": "#E4DDF5",
      "--ink-dark": "#18132E",
      "--ink-muted": "#564E75",
    },
  },
  "dark-cyber-navy": {
    label: "Full Dark Cyber Navy",
    description: "100% dark mode across both the public site and Admin Dashboard.",
    mode: "dark-surface",
    vars: {
      "--navy-deep": "#060D1A",
      "--navy-mid": "#0B172A",
      "--navy-light": "#122442",
      "--accent-blue": "#0EA5E9",
      "--accent-cyan": "#00E5FF",
      "--accent-ink": "#04131D",
      "--surface-white": "#0D1829",
      "--surface-slate": "#08101E",
      "--surface-border": "#1B2E4B",
      "--ink-dark": "#F0F6FF",
      "--ink-muted": "#9BB2D1",
    },
  },
};

export const defaultSiteContent: SiteContent = {
  brandLogo: null,
  brand: {
    name: "Mechaform Designs",
    title: "Mechanical Design & 3D CAD Engineering Studio",
    tagline: "Helping startups & manufacturers bring products to life.",
    location: "Dallas, TX · Serving Clients Worldwide",
  },
  home: {
    heroBadge: "SOLIDWORKS · AUTOCAD · 3D MODELING · DFM",
    heroHeadline: "Precision Mechanical Design Engineered for Manufacturing.",
    heroIntro:
      "Mechaform Designs transforms concepts, sketches, and technical requirements into accurate 3D CAD models, sheet metal fabrications, mechanical assemblies, and production-ready engineering drawings.",
    stats: [
      { label: "CAD Projects Delivered", value: 150, suffix: "+" },
      { label: "Startups & Manufacturers", value: 65, suffix: "+" },
      { label: "Manufacturing Accuracy", value: 99, suffix: "%" },
      { label: "Design Revisions Supported", value: 100, suffix: "%" },
    ],
    processSteps: [
      {
        step: "01",
        title: "Concept & Specification Intake",
        desc: "Share your rough sketch, PDF, reference part, or product brief along with target manufacturing method.",
      },
      {
        step: "02",
        title: "Parametric 3D CAD Engineering",
        desc: "We build clean, feature-based SolidWorks models with proper draft angles, bend radii, and clearances.",
      },
      {
        step: "03",
        title: "DFM Validation & Drawings",
        desc: "Interference checks, tolerance callouts, flat patterns, and GD&T 2D drawings ready for shop floor fabrication.",
      },
      {
        step: "04",
        title: "Production Handoff",
        desc: "Receive native SLDPRT/SLDASM, STEP, IGES, DXF, and PDF drawing packages with responsive revision support.",
      },
    ],
  },
  about: {
    heroIntro:
      "Mechaform Designs is a specialized mechanical engineering and CAD studio focused on SolidWorks 3D modeling, AutoCAD drafting, sheet metal engineering, and product development for startups and industrial manufacturers.",
    mission:
      "Our mission is to bridge the gap between an early engineering idea and a manufacturable physical product—delivering clean, accurate, fabrication-ready CAD packages without agency bloat.",
    story: [
      "Born from hands-on mechanical engineering practice and over 150 published CAD showcases, Mechaform Designs partners directly with hardware founders, machine shops, and manufacturing teams who need dependable 3D modeling and drafting.",
      "Great mechanical design goes far beyond visual geometry. Every enclosure, bracket, shaft, and multi-part assembly is engineered around how it will actually be laser-cut, bent, CNC machined, or injection molded.",
      "Whether you are launching your first hardware prototype or scaling a factory product line, we turn sketches, legacy drawings, and physical concepts into clean SolidWorks and AutoCAD deliverables.",
    ],
    storyClosing:
      "Precision geometry, manufacturing discipline, and responsive communication—built into every CAD file.",
    strengths: [
      {
        title: "Design for Manufacturability (DFM)",
        desc: "Models built specifically for CNC machining, sheet metal laser/press-brake bending, and injection molding.",
      },
      {
        title: "Startup Speed, Industrial Rigor",
        desc: "Direct collaboration with a mechanical design engineer—fast turnaround without sacrificing GD&T standards.",
      },
      {
        title: "Clean Parametric Feature Trees",
        desc: "Fully editable native SolidWorks and AutoCAD files organized so your internal team can iterate effortlessly.",
      },
      {
        title: "End-to-End File Deliverables",
        desc: "Native SLDPRT/SLDASM, STEP, IGES, STL, DXF flat patterns, BOM tables, and print-ready PDF drawings.",
      },
    ],
  },
  services: {
    heroIntro:
      "Comprehensive SolidWorks, AutoCAD, and mechanical product engineering services tailored for startups, product inventors, and manufacturing facilities.",
    items: [
      {
        id: "svc-modeling",
        icon: "modeling",
        image: null,
        title: "SolidWorks 3D CAD Modeling",
        desc: "Parametric 3D mechanical parts and industrial components engineered from sketches, dimensions, PDFs, or reference samples.",
        deliverables: [
          "Feature-based parametric part modeling",
          "Machined & cast component geometry",
          "Surface & solid hybrid modeling",
          "Native SLDPRT + STEP / IGES exports",
          "Manufacturing-ready tolerances",
        ],
        turnaround: "2–5 Business Days",
        price: "From $75 / part",
        cta: "Request 3D Modeling",
      },
      {
        id: "svc-sheetmetal",
        icon: "sheetmetal",
        image: null,
        title: "Sheet Metal Design & Enclosures",
        desc: "Fabrication-ready sheet metal cabinets, brackets, and electrical enclosures with accurate bend allowances and laser-ready flat patterns.",
        deliverables: [
          "Custom enclosures, chassis & panels",
          "K-factor & bend radius optimization",
          "Tab-and-slot self-fixturing joints",
          "1:1 DXF flat patterns for laser/CNC",
          "Bend table & forming callouts",
        ],
        turnaround: "3–5 Business Days",
        price: "From $95 / enclosure",
        cta: "Request Sheet Metal",
      },
      {
        id: "svc-assembly",
        icon: "assembly",
        image: null,
        title: "Mechanical Assemblies & Mechanisms",
        desc: "Multi-component SolidWorks assemblies with proper concentric/coincident mates, motion verification, and interference checking.",
        deliverables: [
          "Top-down & bottom-up assemblies",
          "Collision & clearance verification",
          "Exploded assembly views",
          "Structured Bill of Materials (BOM)",
          "Hardware & fastener integration",
        ],
        turnaround: "4–7 Business Days",
        price: "From $150 / assembly",
        cta: "Request Assembly",
      },
      {
        id: "svc-drawings",
        icon: "drawings",
        image: null,
        title: "AutoCAD & 2D Engineering Drawings",
        desc: "Clear, shop-floor-ready 2D manufacturing drawings with orthographic, section, and detail views, GD&T tolerances, and material specs.",
        deliverables: [
          "ISO / ASME Y14.5 compliant sheets",
          "Section, detail & auxiliary views",
          "GD&T tolerances & surface finish",
          "AutoCAD DWG + PDF drawing sets",
          "Revision control & title blocks",
        ],
        turnaround: "1–3 Business Days",
        price: "From $50 / sheet",
        cta: "Request 2D Drawings",
      },
      {
        id: "svc-product",
        icon: "product",
        image: null,
        title: "Startup Product Development & DFM",
        desc: "Full concept-to-prototype mechanical design helping hardware startups prepare enclosures and mechanisms for 3D printing, CNC, or tooling.",
        deliverables: [
          "Concept architecture & industrial form",
          "3D printing & CNC prototype prep",
          "Injection molding draft & rib design",
          "Design for Assembly (DFA) optimization",
          "Photorealistic CAD renders",
        ],
        turnaround: "1–2 Weeks",
        price: "Custom Quote",
        cta: "Start Product Design",
      },
      {
        id: "svc-conversion",
        icon: "conversion",
        image: null,
        title: "2D-to-3D CAD Conversion & Rebuild",
        desc: "Convert legacy blueprints, scanned PDFs, hand sketches, or STL meshes into clean, fully parametric editable SolidWorks CAD files.",
        deliverables: [
          "Legacy paper/PDF to parametric 3D",
          "Reverse engineering from dimensions",
          "Mesh/STL cleanup to solid BREP",
          "Design modification & modernization",
          "Multi-format CAD package delivery",
        ],
        turnaround: "2–4 Business Days",
        price: "From $65 / model",
        cta: "Request Conversion",
      },
    ],
  },
  portfolio: {
    intro:
      "Explore completed SolidWorks 3D models, sheet metal enclosures, mechanical assemblies, and product engineering packages built for startups and manufacturers.",
  },
  projects: [
    {
      id: "proj-01",
      category: "sheet-metal",
      categoryLabel: "Sheet Metal Design",
      title: "NEMA-Style Industrial Control Enclosure",
      client: "Apex Automation Systems",
      desc: "Laser-cut and press-brake formed 14-gauge steel control cabinet with gasket flange, DIN rail mounts, and DXF flat patterns.",
      full: "Engineered a weather-resistant industrial control enclosure in SolidWorks Sheet Metal. Incorporated folded drip flanges, concealed hinge clearances, louver vents, and tab-and-slot weld alignment features. Delivered complete 1:1 DXF flat patterns and bend-sequence drawings directly to the fabrication shop.",
      software: "SolidWorks Sheet Metal",
      type: "Enclosure Fabrication",
      output: "SLDPRT + DXF Flat Patterns + 2D Drawings",
      tags: ["Sheet Metal", "DXF", "Enclosure", "DFM"],
      image: PLACEHOLDER_SHEETMETAL,
      images: [PLACEHOLDER_SHEETMETAL, PLACEHOLDER_CAD],
      featured: true,
      year: "2026",
    },
    {
      id: "proj-02",
      category: "assemblies",
      categoryLabel: "Mechanical Assemblies",
      title: "Planetary Gearbox & Drive Sub-Assembly",
      client: "Vector Robotics Lab",
      desc: "Compact high-torque planetary reduction unit with helical gear mesh verification, bearing seats, and exploded BOM.",
      full: "Developed a multi-stage planetary gear reducer assembly with precise center-distance tolerances, snap-ring grooves, and sealed housing interfaces. Conducted SolidWorks interference detection and motion studies across full rotation cycles before releasing shop drawings.",
      software: "SolidWorks Assemblies",
      type: "Motion & Power Transmission",
      output: "SLDASM + Exploded BOM + GD&T Drawings",
      tags: ["Gearbox", "Assembly", "Motion Study", "BOM"],
      image: PLACEHOLDER_ASSEMBLY,
      images: [PLACEHOLDER_ASSEMBLY, PLACEHOLDER_CAD],
      featured: true,
      year: "2026",
    },
    {
      id: "proj-03",
      category: "cad",
      categoryLabel: "3D CAD Modeling",
      title: "CNC 5-Axis Hydraulic Manifold Block",
      client: "FluidTech Manufacturing",
      desc: "Precision aluminum manifold featuring cross-drilled fluid ports, O-ring counterbores, and full ASME Y14.5 callouts.",
      full: "Modeled a compact 6061-T6 aluminum hydraulic manifold block optimizing internal cross-port wall thickness and minimum tool-reach depths for 5-axis CNC machining. Included complete port-plug schedule and section views for inspection.",
      software: "SolidWorks & AutoCAD",
      type: "CNC Machined Component",
      output: "STEP + SLDPRT + Inspection Drawing",
      tags: ["CNC", "3D CAD", "Hydraulics", "GD&T"],
      image: PLACEHOLDER_CAD,
      images: [PLACEHOLDER_CAD, PLACEHOLDER_ASSEMBLY],
      featured: true,
      year: "2025",
    },
    {
      id: "proj-04",
      category: "product-dev",
      categoryLabel: "Product Development",
      title: "Portable IoT Sensor Housing (IP65)",
      client: "GridSense Hardware Startup",
      desc: "Injection-molded ABS enclosure with snap-fit bosses, silicone seal channel, and PCB standoffs ready for rapid prototyping.",
      full: "Partnered with an early-stage hardware startup to take their breadboard electronics into a sleek, manufacturable IP65 enclosure. Applied uniform 2.2 mm wall thickness, 2-degree draft angles, brass heat-set insert bosses, and produced SLA prototype files followed by tooling-ready STEP models.",
      software: "SolidWorks Surfacing & DFM",
      type: "Consumer / Industrial Product",
      output: "Tooling STEP + SLA STL + Renderings",
      tags: ["Startup", "Injection Molding", "IoT", "DFM"],
      image: PLACEHOLDER_PRODUCT,
      images: [PLACEHOLDER_PRODUCT, PLACEHOLDER_CAD],
      featured: true,
      year: "2026",
    },
    {
      id: "proj-05",
      category: "sheet-metal",
      categoryLabel: "Sheet Metal Design",
      title: "Modular Server Rack Mounting Chassis",
      client: "CoreData Infrastructure",
      desc: "2U perforated rack-mount chassis with captive PEM nut locations and tool-less side rail detents.",
      full: "Designed a 2U 19-inch rackmount chassis engineered for high-volume punching and progressive press-brake bending. Standardized PEM fastener callouts and airflow perforation ratios for thermal efficiency.",
      software: "SolidWorks Sheet Metal",
      type: "Chassis & Bracketry",
      output: "DXF + Bend Sheet + Assembly",
      tags: ["2U Chassis", "PEM", "Sheet Metal"],
      image: PLACEHOLDER_SHEETMETAL,
      images: [PLACEHOLDER_SHEETMETAL],
      featured: true,
      year: "2025",
    },
    {
      id: "proj-06",
      category: "assemblies",
      categoryLabel: "Mechanical Assemblies",
      title: "Automated Conveyor Diverter Mechanism",
      client: "PackLine Logistics",
      desc: "Pneumatically actuated sorting arm assembly integrating extruded aluminum framing, linear bearings, and sensor brackets.",
      full: "Built a complete conveyor diverter station integrating off-the-shelf 80/20 aluminum profiles, pneumatic cylinders, custom CNC pivot blocks, and optical sensor mounts. Verified stroke travel and zero-interference clearances.",
      software: "SolidWorks & AutoCAD",
      type: "Industrial Automation",
      output: "Full Assembly + Weldment Cut List",
      tags: ["Automation", "Weldments", "Assembly"],
      image: PLACEHOLDER_ASSEMBLY,
      images: [PLACEHOLDER_ASSEMBLY, PLACEHOLDER_PRODUCT],
      featured: true,
      year: "2025",
    },
  ],
  awards: [
    {
      id: "awd-01",
      title: "Certified SolidWorks Professional (CSWP)",
      issuer: "Dassault Systèmes",
      year: "2024",
      desc: "Verified proficiency in parametric part modeling, complex assemblies, configurations, and design tables.",
    },
    {
      id: "awd-02",
      title: "150+ Mechanical Designs Published",
      issuer: "@mechaform_design Portfolio",
      year: "2026",
      desc: "Consistent engineering showcase across SolidWorks, AutoCAD, sheet metal, and industrial product concepts.",
    },
    {
      id: "awd-03",
      title: "Startup & Manufacturing DFM Partner",
      issuer: "Global Hardware Clients",
      year: "2025",
      desc: "Trusted by hardware startups and fabrication shops across North America, Europe, and South Asia.",
    },
  ],
  contact: {
    email: "contact@mechaformdesigns.com",
    whatsapp: "+1 214-896-5298",
    instagram: "https://www.instagram.com/mechaform_design/",
    facebook: "https://www.facebook.com/profile.php?id=100068357740107",
    linkedin: "https://www.linkedin.com",
    location: "Dallas, TX · Remote Worldwide",
  },
  theme: "royal-blueprint",
};

export const CONTENT_STORAGE_KEY = "mechaform_site_content_v1";
export const THEME_STORAGE_KEY = "mechaform_site_theme_v1";
export const AUTH_STORAGE_KEY = "mechaform_admin_auth_v1";
