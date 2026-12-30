import { type CleanedDocument } from "./cleaned-document.js";
import { type CleaningProfile } from "./cleaning-profile.js";
import { fixHyphenation, normalizeSpacing, removeDeclaredPatterns } from "./cleaning-rules.js";
import { type ExtractedDocument } from "./extracted-document.js";

export function cleanDocument(document: ExtractedDocument, profile: CleaningProfile): CleanedDocument{
    const pages = document.pages.map((page)=>{
        const patterns =
            page.pageNumber === 1 ? [...profile.firstPagePatterns, ...profile.pagePatterns] : profile.pagePatterns;

            let text = page.text.trim();
            text = removeDeclaredPatterns(text, patterns);
            text = fixHyphenation(text);
            text = normalizeSpacing(text);
            text = text.trim();

            return{
                pageNumber:page.pageNumber,
                text
            }
    });

    return{
        sourceFileName: document.sourceFileName,
        totalPages: document.totalPages,
        pages
    }
}   