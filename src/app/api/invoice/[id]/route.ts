import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import { getQuoteById } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const quote = getQuoteById(Number(id));

  if (!quote) {
    return NextResponse.json({ ok: false, error: "Devis introuvable" }, { status: 404 });
  }

  const doc = new PDFDocument({ size: "A4", margin: 50 });
  const chunks: Buffer[] = [];

  doc.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
  doc.on("end", () => {
    // no-op; response is emitted after doc.end()
  });

  doc.fontSize(20).text("Facture Nexora Digital", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Client: ${quote.name}`);
  doc.text(`Email: ${quote.email}`);
  doc.text(`Entreprise: ${quote.company || "-"}`);
  doc.text(`Service: ${quote.service}`);
  doc.text(`Budget: ${quote.budget || "-"}`);
  doc.moveDown();
  doc.text(`Message: ${quote.message}`);
  doc.end();

  const pdfBuffer = await new Promise<Buffer>((resolve) => {
    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });
  });

  return new NextResponse(Uint8Array.from(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="facture-${id}.pdf"`,
    },
  });
}
