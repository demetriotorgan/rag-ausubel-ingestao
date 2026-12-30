    import { type CleaningProfile } from "../domain/cleaning-profile.js";

    export const capitulo01CleaningProfile: CleaningProfile = {
        name: "capitulo-01",
        firstPagePatterns: ["CAPÍTULO 1.*?RETENÇÃO SIGNIFICATIVAS\\s*", "SIGNIFICADO E APRENDIZAGEM E RETENÇÃO SIGNIFICATIVAS\\s*"],
        pagePatterns: ["CAPÍTULO 1 APRESENTAÇÃO DA TEORIA[^ ]* [^ ]* [^ ]* [^ ]* [^ ]* [^ ]* [^ ]*", "APRESENTAÇÃO DA TEORIA DA ASSIMILAÇÃO DA APRENDIZAGEM E DA RETENÇÃO SIGNIFICATIVAS\\s*\\d+", "\\d+\\s+CAPÍTULO 1.*?(?=(Conceitos|Podem|PROCESSO|APRESENTAÇÃO|A |O |Em|Na|Tal|Por|É|Se|Também|Devido|Os|As|Além|Contudo))", "\\d+\\s+CAPÍTULO 1\\s*", "APRESENTAÇÃO DA TEORIA.*?\\s+\\d+\\s+"]
    }
