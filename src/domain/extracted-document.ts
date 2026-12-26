export interface ExtractedPage{
    readonly pageNumber:number;
    readonly text:string;
}

export interface ExtractedDocument{
    readonly sourceFileName:string;
    readonly totalPages:number;
    readonly pages: readonly ExtractedPage[];
}