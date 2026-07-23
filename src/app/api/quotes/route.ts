import { NextResponse } from "next/server";
import { saveQuote } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const quote = saveQuote({
      name: String(body.name || ""),
      email: String(body.email || ""),
      company: String(body.company || ""),
      service: String(body.service || ""),
      budget: String(body.budget || ""),
      message: String(body.message || ""),
    });

    return NextResponse.json({ ok: true, quote }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: "Impossible d'enregistrer le devis" }, { status: 500 });
  }
}

export async function GET() {
  const { getAllQuotes } = await import("@/lib/db");
  return NextResponse.json({ ok: true, quotes: getAllQuotes() });
}
