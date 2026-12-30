import type { ReactNode } from "react";
import { MENTORIA, type InscricoesStatus } from "@/site.config";

interface StatusContent {
  /** Etiqueta do topo e da oferta. */
  badge: string;
  heroNotice: ReactNode;
  offerEyebrow: string;
  offerText: string;
  faqPrice: string;
  faqSeats: string;
  /** Lista de espera. Nulo quando a compra está liberada. */
  waitlist: { title: string; text: string; success: string; note: string } | null;
}

const strong = (text: string) => <strong className="font-bold text-[var(--m-dark)]">{text}</strong>;

const offerTextWaitlist =
  "A Mentoria Trader de Sucesso dá acesso a 60 dias de imersão direta com o Bruno Borges aprendendo o Método TDS.";

const prices =
  "R$ 1.200,00 à vista no PIX ou Boleto, ou 12x de R$ 124,11 no cartão de crédito (com possibilidade de usar dois cartões para facilitar a aprovação). É o mesmo acesso completo, incluindo os bônus, independente da forma de pagamento escolhida.";

const seats =
  "São limitadas de verdade, porque o suporte é dado pessoalmente pelo Bruno — não é um curso gravado escalado para milhares de pessoas ao mesmo tempo.";

/** Tudo o que muda na página conforme a situação das inscrições. */
export const STATUS_CONTENT: Record<InscricoesStatus, StatusContent> = {
  aberta: {
    badge: "Inscrições Abertas",
    heroNotice: (
      <>
        Próxima turma com vagas limitadas. Inscrições abertas até {strong(MENTORIA.turma.inscricoes.fim)} ou enquanto houver
        vagas.
      </>
    ),
    offerEyebrow: "Vagas Limitadas",
    offerText:
      "Garanta sua vaga na Mentoria Trader de Sucesso e tenha acesso a 60 dias de imersão direta com o Bruno Borges aprendendo o Método TDS.",
    faqPrice: `O valor cheio é R$ 4.199,00, mas a turma atual tem condição promocional: ${prices}`,
    faqSeats: `${seats} As inscrições ficam abertas até ${MENTORIA.turma.inscricoes.fimComAno}, ou até a turma fechar, o que acontecer primeiro. Depois disso, o acesso só reabre na próxima turma.`,
    waitlist: null,
  },
  "proxima-turma": {
    badge: "Próxima turma em breve",
    heroNotice: (
      <>
        Próxima turma com vagas limitadas. As inscrições abrem em {strong(MENTORIA.turma.inscricoes.abertura)}. Entre na lista
        de espera e seja avisado assim que abrirem.
      </>
    ),
    offerEyebrow: "Próxima Turma",
    offerText: offerTextWaitlist,
    faqPrice: `O valor cheio é R$ 4.199,00, mas a próxima turma tem condição promocional: ${prices}`,
    faqSeats: `${seats} As inscrições abrem em ${MENTORIA.turma.inscricoes.aberturaComAno}, e ficam abertas até ${MENTORIA.turma.inscricoes.fimComAno}, ou até a turma fechar, o que acontecer primeiro.`,
    waitlist: {
      title: "Entre na lista de espera",
      text: `As inscrições da próxima turma abrem em ${MENTORIA.turma.inscricoes.abertura}. Deixe seus dados e seja avisado assim que abrirem.`,
      success: "Você entrou na lista! Vamos te avisar assim que as inscrições abrirem.",
      note: "Quem está na lista é avisado assim que as inscrições abrirem",
    },
  },
  encerrada: {
    badge: "Inscrições Encerradas",
    heroNotice: (
      <>
        {strong("As inscrições desta turma estão encerradas.")} Entre na lista de espera e seja avisado assim que
        abrirmos uma nova turma.
      </>
    ),
    offerEyebrow: "Inscrições Encerradas",
    offerText: offerTextWaitlist,
    faqPrice: `O valor cheio é R$ 4.199,00, mas há uma condição promocional: ${prices}`,
    faqSeats: `${seats} As inscrições desta turma já estão encerradas, e o acesso só reabre na próxima turma.`,
    waitlist: {
      title: "Entre na lista de espera",
      text: "As vagas dessa turma da Mentoria TDS já foram preenchidas. Deixe seus dados e seja avisado assim que abrirmos uma nova turma.",
      success: "Você entrou na lista! Vamos te avisar assim que abrirmos a próxima turma.",
      note: "Quem está na lista é avisado assim que abrirmos uma nova turma",
    },
  },
};
