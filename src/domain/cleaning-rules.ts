export function fixHyphenation(text: string): string {
    //CORRIGE HIFENIZAÇÃO
    text = text.replace(/([A-Za-zÀ-ÿ])-\s+([a-zà-ÿ])/g, "$1$2");
    return text
};

export function normalizeSpacing(text: string): string {
    //Normaliza espaços
    text = text.replace(/ {2,}/g, " ");
    text = text.replace(/\s+([,.!?;:])/g, "$1");
    text = text.replace(/‘\s+/g, "‘");
    text = text.replace(/\s+’/g, "’");
    text = text.replace(/\(\s+/g, "(");
    text = text.replace(/\s+\)/g, ")");
    return text
};

export function removeDeclaredPatterns(text:string, patterns: readonly string[]):string{
    //1. Variavel mutavel de trabalho
    let removedPatterns = text;
    
    //2. Percorre a lista na ordem declarada
    for (let i = 0; i < patterns.length; i++){
         const anchored = new RegExp(`^\\s*(?:${patterns[i]})`);
            removedPatterns = removedPatterns.replace(anchored, "");
    }
    return removedPatterns
}