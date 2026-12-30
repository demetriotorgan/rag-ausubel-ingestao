export interface CleaningProfile{
    readonly name:string;
    readonly firstPagePatterns: readonly string[];
    readonly pagePatterns: readonly string[];
}