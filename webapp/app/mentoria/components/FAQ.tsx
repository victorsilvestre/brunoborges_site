"use client";

import { useState } from "react";
import { MessageCircle, Plus } from "lucide-react";
import { SESSAO } from "../../salaeducacional/config";
import { TURMA } from "../config";
import { container, Eyebrow, sectionPadding, textClass, titleClass } from "./ui";

const WHATSAPP_URL =
  "https://wa.me/5562982612893?text=" +
  encodeURIComponent(
    "Olá! Queria mais informações sobre a Mentoria Trader de Sucesso.",
  );

const faqs = [
  {
    q: "1. Sou iniciante e nunca operei ao vivo. Consigo acompanhar?",
    a: "Sim. A mentoria foi estruturada em uma lógica progressiva que começa pelos fundamentos absolutos da leitura candle a candle e movimentação do preço, muito antes de falar em estratégia. Você não precisa saber nada de Day Trade para começar — só precisar querer aprender do jeito certo. E se já opera há um tempo mas ainda não tem consistência, a mentoria também serve para organizar o que você já sabe dentro de um método só.",
  },
  {
    q: "2. Não tenho muito tempo livre. Vou conseguir acompanhar os 60 dias?",
    a: "A carga é real (+100h de conteúdo), mas o formato foi pensado para caber na rotina de quem trabalha: são 3 aulas ao vivo por semana, todas gravadas e liberadas na área de membros com acesso vitalício. Se você perder um encontro ao vivo, assiste a gravação no seu tempo. O importante é manter constância ao longo dos 60 dias, não estar presente em 100% dos encontros.",
  },
  {
    q: "3. Já fiz outros cursos de trade e não deu resultado. Por que essa mentoria seria diferente?",
    a: "Porque o problema raramente é falta de conteúdo — é falta de uma base que conecte tudo o que você já viu. A Mentoria TDS não entrega mais um pacote de setups soltos: ensina Price Action puro, sem indicadores, para você entender o motivo por trás de cada movimento do preço. Você sai sabendo o porquê de uma entrada, não só o padrão a decorar. E ao longo dos 60 dias você tem acompanhamento ao vivo com o Bruno para corrigir erros na prática, não sozinho.",
  },
  {
    q: "4. O que é a Sala Educacional e como ela me ajuda a operar de verdade?",
    a: `É um bônus exclusivo de 30 dias em que você acompanha Bruno Borges ao vivo, das ${SESSAO.inicio} às ${SESSAO.fim}, com o mercado aberto. O foco não é receber calls ou sinais prontos — é ver o raciocínio de Price Action sendo aplicado em tempo real, no candle se formando, para você treinar a própria leitura em vez de depender da leitura de outra pessoa.`,
  },
  {
    q: "5. O suporte para tirar dúvidas é direto com o Bruno ou com uma equipe?",
    a: "É direto com o Bruno Borges. Você não vai falar com monitores terceirizados nem receber respostas prontas. As dúvidas de gráfico, contexto de mercado e gerenciamento de risco são analisadas por quem construiu o método — por isso as vagas da turma são limitadas.",
  },
  {
    q: "6. O método funciona só no Mini Índice ou dá pra usar em outros ativos?",
    a: "Funciona em qualquer ativo líquido. Como o Método TDS é fundamentado em Price Action puro — leitura de oferta, demanda e comportamento do preço —, os mesmos conceitos e setups valem para Mini Índice, Mini Dólar, Nasdaq, Ouro e outros gráficos líquidos. Você aprende a ler o mercado, não a decorar um ativo específico.",
  },
  {
    q: "7. Quanto custa e quais são as formas de pagamento?",
    a: "O valor cheio é R$ 4.199,00, mas a turma atual tem condição promocional: R$ 1.200,00 à vista no PIX ou Boleto, ou 12x de R$ 124,11 no cartão de crédito (com possibilidade de usar dois cartões para facilitar a aprovação). É o mesmo acesso completo, incluindo os bônus, independente da forma de pagamento escolhida.",
  },
  {
    q: "8. Preciso ter uma quantia grande de capital para começar a aplicar o método?",
    a: "Não. A mentoria ensina leitura de mercado e gerenciamento de risco desde a base — inclusive como dimensionar operações e proteger capital, seja ele pequeno ou grande. Você também pode aplicar o método numa conta simulador, gratuita e disponibilizada pelas próprias corretoras, para treinar a leitura e ganhar confiança sem colocar dinheiro real em risco. O foco é desenvolver o processo correto de decisão antes de pensar em aumentar o tamanho das operações.",
  },
  {
    q: "9. E se eu entrar e perceber que a mentoria não é para mim?",
    a: "Você tem uma garantia incondicional de 15 dias corridos. Assista às primeiras aulas, participe dos encontros ao vivo e conheça o ecossistema TDS por dentro. Se achar que não faz sentido para você, basta enviar um e-mail ou mensagem e devolvemos 100% do valor, sem burocracia e sem perguntas. O risco fica todo do nosso lado.",
  },
  {
    q: "10. As vagas para essa turma são mesmo limitadas?",
    a: `São limitadas de verdade, porque o suporte é dado pessoalmente pelo Bruno — não é um curso gravado escalado para milhares de pessoas ao mesmo tempo. As inscrições ficam abertas até ${TURMA.inscricoes.fimComAno}, ou até a turma fechar, o que acontecer primeiro. Depois disso, o acesso só reabre na próxima turma.`,
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className={`${container} ${sectionPadding}`}>
      <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[0.8fr_1fr]">
        <div className="flex flex-col items-start gap-6 self-start lg:sticky lg:top-16">
          <Eyebrow>Perguntas Frequentes</Eyebrow>
          <h2 className={`${titleClass} lg:text-[2.875rem]`}>Tire todas as suas dúvidas sobre a Mentoria TDS</h2>
          <p className={`${textClass} text-[var(--m-body)]`}>
            Respostas objetivas e transparentes para as principais perguntas de
            quem quer ingressar na mentoria, mas ainda possui alguma dúvida.
          </p>
          <div className="flex w-full flex-col items-start gap-2 rounded-[24px] bg-[var(--m-subtle)] p-6">
            <p className="text-base leading-relaxed text-[var(--m-body)]">
              Ainda ficou com alguma dúvida sobre a mentoria? Fale com nosso time
              de atendimento.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2.5 text-base font-bold leading-snug underline decoration-[var(--m-lime)] decoration-[3px] underline-offset-[6px] hover:decoration-[var(--m-dark)]"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
              Conversar via WhatsApp com a Equipe de Atendimento
            </a>
          </div>
        </div>

        <div className="border-t-2 border-[var(--m-dark)]">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q} className="border-b border-[var(--m-border)]">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-lg font-bold leading-snug"
                  >
                    {item.q}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen ? "bg-[var(--m-lime)]" : "bg-[var(--m-subtle)]"
                      }`}
                    >
                      <Plus
                        aria-hidden="true"
                        className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className={`faq-content ${isOpen ? "is-open" : ""}`}>
                  <div>
                    <p className="text-pretty pb-7 pr-6 text-[17px] leading-[1.62] text-[var(--m-body)] sm:pr-14">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
