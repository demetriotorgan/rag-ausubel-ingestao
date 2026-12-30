export interface CleanedPage{
    readonly pageNumber: number;
    readonly text:string;
};

export interface CleanedDocument{
    readonly sourceFileName: string;
    readonly totalPages: number;
    readonly pages: readonly CleanedPage[];
};

