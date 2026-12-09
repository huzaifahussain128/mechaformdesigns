import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { defaultSiteContent, SiteContent } from "@/lib/content";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "site-content.json");

let cachedContent: SiteContent | null = null;

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export async function GET() {
  try {
    if (cachedContent) {
      return NextResponse.json(cachedContent);
    }
    ensureDataDir();
    if (fs.existsSync(CONTENT_FILE)) {
      const raw = fs.readFileSync(CONTENT_FILE, "utf-8");
      cachedContent = JSON.parse(raw) as SiteContent;
      return NextResponse.json(cachedContent);
    }
    cachedContent = defaultSiteContent;
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(defaultSiteContent, null, 2));
    return NextResponse.json(defaultSiteContent);
  } catch {
    return NextResponse.json(defaultSiteContent);
  }
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as SiteContent;
    if (!body || !body.brand || !body.services || !body.projects) {
      return NextResponse.json(
        { error: "Invalid site content payload" },
        { status: 400 }
      );
    }
    ensureDataDir();
    cachedContent = body;
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(body, null, 2));
    return NextResponse.json({ success: true, content: body });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to save content", details: message },
      { status: 500 }
    );
  }
}
