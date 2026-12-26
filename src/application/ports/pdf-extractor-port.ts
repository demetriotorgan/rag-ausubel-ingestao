import type { ExtractedDocument } from "../../domain/extracted-document.js";

export interface PdfExtractionInput {
  readonly sourceFileName: string;
  readonly content: Uint8Array;
}

export interface PdfExtractorPort {
  extract(input: PdfExtractionInput): Promise<ExtractedDocument>;
}