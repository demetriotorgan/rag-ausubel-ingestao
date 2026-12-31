export const MAX_CHUNK_CHARS = 4500;
export const TARGET_CHUNK_CHARS = 3000;
export const MIN_TAIL_CHARS = 800;

export function splitSectionText(text: string): string[] {
    const trimmed = text.trim();

    //1. Se texto maior que MAX_CHUNCK_CHARS devolve a lista com ele mesmo
    if (trimmed.length <= MAX_CHUNK_CHARS) {
        return [trimmed];
    }

    //2.Se passa, quebra em frases pela expressão do rascunho, [^.!?]+[.!?]+ global: cada frase é tudo até um ponto, exclamação ou interrogação, inclusive ele. Se não encontrar frase nenhuma, o texto inteiro é a “frase” única.
    const sentences = trimmed.match(/[^.!?]+[.!?]+/g) ?? [trimmed];
    const parts: string[] = [];
    let current = "";

    //3.Acumula frases numa parte até passar de 3.000; quando a próxima frase estouraria e a parte já tem conteúdo, fecha a parte aparada e começa outra com essa frase
    for (const sentence of sentences) {
        if (
            current.length > 0 &&
            current.length + sentence.length > TARGET_CHUNK_CHARS
        ) {
            parts.push(current.trim());
            current = sentence;
        } else {
            current += sentence;
        }
    }

    //4.No fim, se sobrou rabinho menor que 800 e já existe parte anterior, junta o rabinho nela com um espaço, em vez de criar chunk órfão. 
    const tail = current.trim();
    if (tail.length > 0) {
        if (tail.length < MIN_TAIL_CHARS && parts.length > 0) {
            parts[parts.length - 1] = `${parts[parts.length - 1]} ${tail}`;
        } else {
            parts.push(tail);
        }
    }

    return parts;
}


export function buildChunkId(sourceFileName: string, order: number): string{
    const origin = sourceFileName
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${origin}-chunk-${String(order).padStart(2, "0")}`;
}

export function isValidChunkText(text: string): boolean {
  return text.trim().length > 0;
}