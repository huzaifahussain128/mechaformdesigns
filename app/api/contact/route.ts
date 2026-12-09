import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { InquiryItem } from "@/lib/content";

const DATA_DIR = path.join(process.cwd(), "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

function readInquiries(): InquiryItem[] {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeInquiries(items: InquiryItem[]) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(items, null, 2));
}

export async function GET() {
  const inquiries = readInquiries();
  return NextResponse.json(inquiries);
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, company, phone, service, budget, timeline, message } = data;

    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, service, message)" },
        { status: 400 }
      );
    }

    const inquiry: InquiryItem = {
      id: `inq-${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim(),
      company: company ? String(company).trim() : "",
      phone: phone ? String(phone).trim() : "",
      service: String(service).trim(),
      budget: budget ? String(budget).trim() : "Not specified",
      timeline: timeline ? String(timeline).trim() : "Flexible",
      message: String(message).trim(),
      status: "new",
      createdAt: new Date().toISOString(),
    };

    const inquiries = readInquiries();
    inquiries.unshift(inquiry);
    writeInquiries(inquiries);

    // Forward to optional Python backend if active on port 8000
    const pythonUrl = process.env.PYTHON_BACKEND_URL || "http://127.0.0.1:8000";
    try {
      await fetch(`${pythonUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
        signal: AbortSignal.timeout(1000),
      });
    } catch {
      // Optional Python backend not running; Next.js persisted the submission safely
    }

    return NextResponse.json({
      success: true,
      message: "Quote inquiry received successfully",
      inquiry,
    });
  } catch (err: unknown) {
    const details = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to process inquiry", details },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();
    if (!id || !status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }
    const inquiries = readInquiries();
    const updated = inquiries.map((item) =>
      item.id === id ? { ...item, status } : item
    );
    writeInquiries(updated);
    return NextResponse.json({ success: true, inquiries: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    const inquiries = readInquiries();
    const filtered = inquiries.filter((item) => item.id !== id);
    writeInquiries(filtered);
    return NextResponse.json({ success: true, inquiries: filtered });
  } catch {
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
  }
}
