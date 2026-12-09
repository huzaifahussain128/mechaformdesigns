import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mf-page-header" style={{ minHeight: "75vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <span className="mf-eyebrow-cyan">ERROR 404 // DRAWING NOT FOUND</span>
        <h1>Blueprint Coordinate Missing</h1>
        <p style={{ margin: "0 auto 28px" }}>
          The page or CAD asset you requested could not be located. Return to the main engineering studio or explore our services.
        </p>
        <Link href="/" className="btn btn-cyan">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
