export const INSCRICOES_STATUS_OPCOES = ["aberta", "encerrada", "proxima-turma"] as const;
export type InscricoesStatus = (typeof INSCRICOES_STATUS_OPCOES)[number];

// Situação das inscrições. A página /mentoria fica sempre no ar; muda só o que a pessoa pode fazer:
// "proxima-turma" = turma nova com data marcada (usa as datas de TURMA) + lista de espera
// "aberta"        = compra liberada na Hotmart
// "encerrada"     = turma fechada, sem data para a próxima + lista de espera
// Para trocar, mude o valor abaixo e publique.
export const INSCRICOES_STATUS = "proxima-turma" as InscricoesStatus;

// Textos da turma atual, usados na página de vendas e na de compra realizada.
export const TURMA = {
    nome: "Janeiro/27",
    inscricoes: {
        abertura: "07/01 às 21h",
        aberturaComAno: "07/01/2027, às 21h",
        fim: "19/01 às 19h",
        fimComAno: "19/01/2027, às 19h",
    },
    inicioAulas: {
        curto: "19/01 às 19h",
        comAno: "19/01/2027 às 19h",
    },
} as const;

export const HOTMART_URL = "https://pay.hotmart.com/U107643974N";

// Abre o formulário da lista de espera: /mentoria#lista-de-espera
export const LISTA_ESPERA_ID = "lista-de-espera";
