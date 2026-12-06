import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

/** One run of text on a PDF page, with the position of its baseline start. */
export type PdfTextItem = Readonly<{ text: string; x: number; y: number }>;
export type PdfTextPage = readonly PdfTextItem[];
export type PdfTextExtractor = (bytes: Uint8Array) => Promise<readonly PdfTextPage[]>;

function normalizeText(value: string): string {
  return value
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Reads every page's text runs with their positions; images are never decoded. */
export async function extractPdfTextPages(bytes: Uint8Array): Promise<readonly PdfTextPage[]> {
  const loadingTask = getDocument({ data: bytes, stopAtErrors: true, useSystemFonts: true });
  const document = await loadingTask.promise;
  const pages: PdfTextPage[] = [];
  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(
        content.items
          .filter(
            (item): item is typeof item & { str: string; transform: number[] } => "str" in item
          )
          .map((item) => {
            const transform: unknown = item.transform;
            const rawX: unknown = Array.isArray(transform) ? transform[4] : undefined;
            const rawY: unknown = Array.isArray(transform) ? transform[5] : undefined;
            return {
              text: normalizeText(item.str),
              x: typeof rawX === "number" ? rawX : 0,
              y: typeof rawY === "number" ? rawY : 0
            };
          })
          .filter((item) => item.text.length > 0)
      );
      page.cleanup();
    }
  } finally {
    await loadingTask.destroy();
  }
  return pages;
}

/** Orders a page's text top to bottom, then left to right, as it reads on paper. */
export function readingOrder(page: PdfTextPage): PdfTextItem[] {
  return [...page].sort((a, b) => (Math.abs(a.y - b.y) > 2 ? b.y - a.y : a.x - b.x));
}
