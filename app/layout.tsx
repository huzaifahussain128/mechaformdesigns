import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ContentProvider } from "@/lib/ContentContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A192F",
};

export const metadata: Metadata = {
  title: "Mechaform Designs — SolidWorks, AutoCAD & 3D Mechanical Engineering",
  description:
    "Mechaform Designs helps startups and manufacturers bring products to life with precision SolidWorks 3D CAD modeling, sheet metal design, mechanical assemblies, and manufacturing-ready drawings.",
  icons: {
    icon: "/icon.svg",
  },
  keywords: [
    "Mechaform Designs",
    "Mechanical Design Engineer",
    "SolidWorks 3D Modeling",
    "AutoCAD Drafting",
    "Sheet Metal Design",
    "Product Development",
    "DFM Engineering",
    "CAD Portfolio",
  ],
  openGraph: {
    title: "Mechaform Designs — Mechanical Design & 3D CAD Studio",
    description:
      "Helping startups & manufacturers bring products to life with SolidWorks, AutoCAD, and manufacturing-ready 3D CAD engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ContentProvider>
          <Navbar />
          {children}
          <Footer />
        </ContentProvider>
      </body>
    </html>
  );
}
