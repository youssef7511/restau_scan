import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import type { MenuDocument, MenuItem } from "../menu/types.js";

type BuildPdfOptions = {
  outFilePath: string;
};

function formatPrice(currencySymbol: string, price: number): string {
  return `${currencySymbol}${price.toFixed(2)}`;
}

function renderTags(tags?: MenuItem["tags"]): string {
  if (!tags || tags.length === 0) return "";
  const map: Record<string, string> = {
    vegetarian: "Vegetarian",
    vegan: "Vegan",
    spicy: "Spicy",
    glutenFree: "Gluten-free"
  };
  return tags.map(t => map[t] ?? t).join(" • ");
}

export async function buildMenuPdf(menu: MenuDocument, options: BuildPdfOptions): Promise<void> {
  await fs.promises.mkdir(path.dirname(options.outFilePath), { recursive: true });

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 48, left: 48, right: 48, bottom: 48 },
    info: {
      Title: `${menu.restaurant.name} - Menu`,
      Author: menu.restaurant.name
    }
  });

  const stream = fs.createWriteStream(options.outFilePath);
  doc.pipe(stream);

  // Header
  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .text(menu.restaurant.name, { align: "left" });

  doc
    .moveDown(0.35)
    .font("Helvetica")
    .fontSize(10.5)
    .fillColor("#444444")
    .text(`${menu.restaurant.address}   •   ${menu.restaurant.phone}`)
    .text(`Hours: ${menu.restaurant.hours}`)
    .text(`Last updated: ${menu.lastUpdatedISO}`);

  doc
    .moveDown(0.8)
    .moveTo(doc.page.margins.left, doc.y)
    .lineTo(doc.page.width - doc.page.margins.right, doc.y)
    .lineWidth(1)
    .strokeColor("#E5E7EB")
    .stroke();

  doc.fillColor("#111111");

  // Layout helpers
  const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const rightColumnWidth = 90;
  const leftColumnWidth = pageWidth - rightColumnWidth;

  for (const category of menu.categories) {
    doc
      .moveDown(0.9)
      .font("Helvetica-Bold")
      .fontSize(15)
      .fillColor("#111111")
      .text(category.title, { underline: false });

    doc.moveDown(0.4);

    for (const item of category.items) {
      // Name + price row
      const startY = doc.y;

      doc
        .font("Helvetica-Bold")
        .fontSize(11.5)
        .fillColor("#111111")
        .text(item.name, doc.page.margins.left, startY, {
          width: leftColumnWidth,
          continued: false
        });

      doc
        .font("Helvetica-Bold")
        .fontSize(11.5)
        .fillColor("#B91C1C")
        .text(formatPrice(menu.restaurant.currencySymbol, item.price), doc.page.margins.left + leftColumnWidth, startY, {
          width: rightColumnWidth,
          align: "right"
        });

      doc
        .moveDown(0.25)
        .font("Helvetica")
        .fontSize(10)
        .fillColor("#4B5563")
        .text(item.description, {
          width: pageWidth
        });

      const tagsText = renderTags(item.tags);
      if (tagsText) {
        doc
          .moveDown(0.15)
          .font("Helvetica")
          .fontSize(9)
          .fillColor("#6B7280")
          .text(tagsText, { width: pageWidth });
      }

      doc
        .moveDown(0.55)
        .moveTo(doc.page.margins.left, doc.y)
        .lineTo(doc.page.width - doc.page.margins.right, doc.y)
        .lineWidth(0.6)
        .strokeColor("#F3F4F6")
        .stroke()
        .moveDown(0.55);
    }
  }

  // Footer notes
  doc
    .moveDown(0.5)
    .font("Helvetica-Bold")
    .fontSize(11)
    .fillColor("#111111")
    .text("Notes");

  doc
    .moveDown(0.25)
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor("#4B5563");

  for (const line of menu.footerNotes) {
    doc.text(`• ${line}`, { width: pageWidth });
  }

  doc.end();

  await new Promise<void>((resolve, reject) => {
    stream.on("finish", () => resolve());
    stream.on("error", (err) => reject(err));
  });
}
