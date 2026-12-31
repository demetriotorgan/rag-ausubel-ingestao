import { type ChunkingProfile } from "./chunking-profile.js";
import { type CleanedDocument } from "./cleaned-document.js";

export interface DocumentSection {
    readonly section: string;
    readonly pageStart: number;
    readonly pageEnd: number;
    readonly text: string;
}

export function locateSections(document: CleanedDocument, profile: ChunkingProfile): DocumentSection[] {
    // Movimento 1 — achatar com mapa de páginas
    let fullText = "";
    const pageStarts: { pageNumber: number; start: number }[] = [];

    for (const page of document.pages) {
        if (fullText.length > 0) {
            fullText += " ";
        }
        pageStarts.push({ pageNumber: page.pageNumber, start: fullText.length });
        fullText += page.text;
    }

    const pageAt = (index: number): number => {
        let current = pageStarts[0]?.pageNumber ?? 1;
        for (const entry of pageStarts) {
            if (entry.start <= index) {
                current = entry.pageNumber;
            }
        }
        return current;
    };

    // Movimento 2 — achar os títulos na ordem do perfil
    const found: { heading: string; index: number }[] = [];
    let cursor = 0;

    for (const heading of profile.headings) {
        const index = fullText.indexOf(heading, cursor);
        if (index >= 0) {
            found.push({ heading, index });
            cursor = index + heading.length;
        }
    }

    // Movimento 3 — títulos achados viram seções
    const sections: DocumentSection[] = [];
    const firstIndex = found[0]?.index ?? fullText.length;
    const introduction = fullText.slice(0, firstIndex).trim();

    if (introduction.length > 0) {
        sections.push({
            section: profile.introductionSection,
            pageStart: pageAt(0),
            pageEnd: pageAt(Math.max(0, firstIndex - 1)),
            text: introduction,
        });
    }

    for (let i = 0; i < found.length; i += 1) {
        const current = found[i]!;
        const end = found[i + 1]?.index ?? fullText.length;
        const text = fullText.slice(current.index, end).trim();

        if (text.length > 0) {
            sections.push({
                section: current.heading,
                pageStart: pageAt(current.index),
                pageEnd: pageAt(Math.max(current.index, end - 1)),
                text,
            });
        }
    }

    return sections;
}