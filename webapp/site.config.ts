/**
 * Painel de controle do site: o que está no ar, datas e links que mudam a cada edição.
 * Depois de mudar algo aqui, é preciso publicar para valer no site.
 */

// ─── MARATONA ────────────────────────────────────────────────────────────────

export const MARATONA = {
    /**
     * true  = /maratona no ar, com a chamada na página inicial e na página de links.
     * false = /maratona leva para /mentoria e as chamadas somem.
     */
    noAr: true as boolean,

    // Nova edição: atualize os campos abaixo e, na Vercel, a lista da Brevo (BREVO_LIST_ID).
    // Os títulos das aulas ficam em app/maratona/components/Schedule.tsx.
    numero: "17ª",
    periodo: "5 a 8 de janeiro",
    periodoCurto: "5 a 8/01",
    dias: "5, 6, 7 e 8/01",
    diasDaSemana: "Terça a Sexta",
    horario: "20h",
    aulas: [
        { dia: "Terça", data: "05/01" },
        { dia: "Quarta", data: "06/01" },
        { dia: "Quinta", data: "07/01" },
        { dia: "Sexta", data: "08/01" },
    ],
    tiraDuvidas: { dia: "Segunda-feira", data: "11/01" },
    /** Código do convite do grupo no Telegram (o que vem depois de t.me/+). */
    grupoTelegram: "oMu6AtOYsBYyMzAx",
    /** Identifica a edição no formulário de inscrição. */
    campanha: "maratona-jan-2027",
} as const;

// ─── MENTORIA ────────────────────────────────────────────────────────────────

export const INSCRICOES_OPCOES = ["aberta", "encerrada", "proxima-turma"] as const;
export type InscricoesStatus = (typeof INSCRICOES_OPCOES)[number];

export const MENTORIA = {
    /**
     * A página /mentoria fica sempre no ar; muda o que a pessoa pode fazer:
     * "proxima-turma" = turma nova com data marcada (usa as datas abaixo) + lista de espera
     * "aberta"        = compra liberada na Hotmart
     * "encerrada"     = turma fechada, sem data para a próxima + lista de espera
     */
    inscricoes: "proxima-turma" as InscricoesStatus,

    hotmartUrl: "https://pay.hotmart.com/U107643974N",

    // Também aparece na página de compra realizada.
    turma: {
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
    },
} as const;

/** Endereço que abre o formulário da lista de espera: /mentoria#lista-de-espera */
export const LISTA_ESPERA_ID = "lista-de-espera";
