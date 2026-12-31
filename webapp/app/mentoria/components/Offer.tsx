import { ArrowRight, Bell, CalendarCheck, Check, Flag, Lock, ShieldCheck } from "lucide-react";
import { MENTORIA, LISTA_ESPERA_ID, type InscricoesStatus } from "@/site.config";
import { STATUS_CONTENT } from "./statusContent";
import { BuyButton } from "./BuyButton";
import { buttonClass, container, Eyebrow, sectionPadding, textClass } from "./ui";

const included = [
  { bold: "60 dias de Mentoria TDS", rest: " com encontros práticos" },
  { bold: "3 aulas ao vivo por semana", rest: " diretamente com Bruno Borges" },
  {
    bold: "+100 horas de conteúdo",
    rest: " estruturado do básico ao avançado",
  },
  {
    bold: "30 dias de Sala Educacional",
    rest: " no 2º mês (Bônus Exclusivo)",
  },
  {
    bold: "Aula prática todo sábado",
    rest: " com Bruno ou alunos operando (Bônus Exclusivo)",
  },
  { bold: "Grupo exclusivo", rest: " da turma para troca de estudos diários" },
  { bold: "Suporte de dúvidas diretamente com Bruno Borges", rest: "" },
  { bold: "Acesso vitalício às gravações", rest: " de todas as aulas" },
  {
    bold: "",
    rest: "Todos os materiais complementares e planilhas do Método TDS",
  },
];

export function Offer({ status }: { status: InscricoesStatus }) {
  const { offerEyebrow, offerText, waitlist } = STATUS_CONTENT[status];

  return (
    <section id="inscricao" className="bg-[var(--m-lime)]">
      {/* Com a compra liberada, o link da lista de espera cai na oferta. */}
      {!waitlist && <span id={LISTA_ESPERA_ID} />}
      <div className={`${container} ${sectionPadding}`}>
        <div className="mx-auto mb-9 flex max-w-[44rem] flex-col items-center gap-4 text-center lg:mb-11">
          <Eyebrow tone="dark">{offerEyebrow}</Eyebrow>
          <h2 className="text-balance text-[clamp(1.875rem,3.8vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em]">
            Sua evolução no mercado pode começar aqui.
          </h2>
          <p className={`${textClass} max-w-[38rem]`}>
            {offerText}
          </p>
        </div>

        {/* Uma peça só: preço, o que está incluído e a garantia. No celular o preço vem primeiro. */}
        <div className="mx-auto grid max-w-[62rem] overflow-hidden rounded-[28px] bg-white lg:grid-cols-[1.18fr_1fr]">
          <div className="order-2 p-6 sm:p-9 lg:order-1">
            <h3 className="mb-5 text-xl font-bold tracking-[-0.015em]">Tudo que está incluído:</h3>
            <ul className="flex flex-col gap-3">
              {included.map((item) => (
                <li key={item.bold + item.rest} className="flex items-start gap-3 text-base leading-[1.45] text-[var(--m-body)]">
                  <Check aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--m-bull)]" strokeWidth={3} />
                  <span>
                    {item.bold && <strong className="font-bold text-[var(--m-dark)]">{item.bold}</strong>}
                    {item.rest}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="on-dark order-1 flex flex-col items-start justify-center gap-4 bg-[var(--m-dark)] p-6 text-white sm:p-9 lg:order-2">
            <p className="text-[15px] font-semibold text-[var(--m-lime)]">Valor Promocional da Turma</p>
            <div className="text-base text-[var(--m-on-dark)]">
              <p>
                <s>De R$ 4.199,00</s> por apenas:
              </p>
              <p className="mt-3">12x de</p>
              <p className="my-0.5 whitespace-nowrap text-[clamp(2.75rem,4.6vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.04em] text-white">
                R$ 124,11
              </p>
              <p>no cartão de crédito</p>
            </div>
            <p className="text-base text-[var(--m-on-dark)]">
              Ou à vista com desconto: <strong className="whitespace-nowrap font-bold text-white">R$ 1.200,00</strong>
            </p>
            {waitlist ? (
              <a href={`#${LISTA_ESPERA_ID}`} className={`mt-1 ${buttonClass()}`}>
                Entrar na lista de espera
                <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
              </a>
            ) : (
              <BuyButton href={MENTORIA.hotmartUrl} className="mt-1">
                Garantir minha vaga
                <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
              </BuyButton>
            )}
            <div className="flex flex-col gap-1.5 text-sm text-[var(--m-on-dark)]">
              <p>Vagas limitadas para garantir o suporte direto</p>
              {waitlist ? (
                <p className="flex items-start gap-2">
                  <Bell aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--m-lime)]" />
                  {waitlist.note}
                </p>
              ) : (
                <p className="flex items-start gap-2">
                  <Lock aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--m-lime)]" />
                  Pagamento seguro • Acesso instantâneo à plataforma
                </p>
              )}
            </div>
            {status !== "encerrada" && (
              <div className="mt-1 flex w-full flex-col gap-2 border-t border-[var(--m-line-dark)] pt-4 text-[15px]">
                <p className="flex items-start gap-2.5">
                  <CalendarCheck aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--m-lime)]" />
                  <span>
                    <strong className="font-bold">Inscrições:</strong> {MENTORIA.turma.inscricoes.abertura} até {MENTORIA.turma.inscricoes.fim}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Flag aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--m-lime)]" />
                  <span>
                    <strong className="font-bold">Início das aulas:</strong> {MENTORIA.turma.inicioAulas.curto}
                  </span>
                </p>
              </div>
            )}
          </div>

          <div className="order-3 flex flex-col gap-4 bg-[var(--m-subtle)] p-6 sm:flex-row sm:gap-6 sm:p-9 lg:col-span-2">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--m-lime)]"
            >
              <ShieldCheck className="h-7 w-7" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold leading-[1.28] tracking-[-0.015em]">15 dias para conhecer a Mentoria por dentro.</h3>
              <p className="text-pretty text-base leading-[1.6] text-[var(--m-body)]">
                Você tem 15 dias a partir da compra para assistir às primeiras
                aulas e decidir. Se achar que o conteúdo não é para você, que o
                método não faz sentido ou simplesmente não quiser continuar,
                basta solicitar o reembolso.
                Devolveremos 100% do seu investimento sem questionamentos e sem
                burocracia. O risco é todo nosso.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-1.5 pt-1 text-[15px] font-semibold">
                {["Reembolso integral dentro do período", "Sem burocracia"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--m-bull)]" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
