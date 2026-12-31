export interface Chunk{
    readonly id: string;
    readonly order: number;
    readonly sourceFileName: string;
    readonly section: string;
    readonly pageStart: number;
    readonly pageEnd: number;
    readonly text: string;
};

