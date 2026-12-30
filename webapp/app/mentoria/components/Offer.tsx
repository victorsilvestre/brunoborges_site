import { ArrowRight, CalendarCheck, Check, Flag, Lock } from "lucide-react";
import { HOTMART_URL, TURMA } from "../config";
import { container, Eyebrow, sectionPadding, textClass } from "./ui";

const included = [
  { bold: "60 dias de Mentoria TDS", rest: " com encontros práticos" },
  { bold: "3 aulas ao vivo por semana", rest: " diretamente com Bruno Borges" },
  {
    bold: "+100 horas de conteúdo",
    rest: " estruturado do básico ao avançado",
  },
  {
    bold: "30 dias de Sala Educacional",
    rest: " ao vivo de manhã (Bônus Exclusivo)",
  },
  {
    bold: "",
    rest: "Aulas práticas com alunos operando aos sábados",
  },
  { bold: "Grupo exclusivo", rest: " da turma para troca de estudos diários" },
  { bold: "Suporte de dúvidas diretamente com Bruno Borges", rest: "" },
  { bold: "Acesso vitalício às gravações", rest: " de todas as aulas" },
  {
    bold: "",
    rest: "Todos os materiais complementares e planilhas do Método TDS",
  },
];

const cardClass = "rounded-[28px] p-7 sm:p-10 lg:p-12";

export function Offer() {
  return (
    <section id="inscricao" className="bg-[var(--m-lime)]">
      <div className={`${container} ${sectionPadding}`}>
        <div className="mx-auto mb-10 flex max-w-[54rem] flex-col items-center gap-5 text-center lg:mb-14">
          <Eyebrow tone="dark">Vagas Limitadas</Eyebrow>
          <h2 className="text-balance text-[clamp(2.375rem,5.2vw,4.375rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            Sua evolução no mercado pode começar aqui.
          </h2>
          <p className={`${textClass} max-w-[42rem] lg:text-[19px]`}>
            Garanta sua vaga na Mentoria Trader de Sucesso e tenha acesso a 60
            dias de imersão direta com o Bruno Borges aprendendo o Método TDS.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* No celular o preço vem antes da lista. */}
          <div className={`${cardClass} order-2 bg-white lg:order-1`}>
            <h3 className="mb-6 text-[clamp(1.5rem,2.3vw,1.875rem)] font-bold tracking-[-0.02em]">Tudo que está incluído:</h3>
            <ul className="flex flex-col gap-4">
              {included.map((item) => (
                <li key={item.bold + item.rest} className="flex items-start gap-3.5 text-[17px] leading-[1.45] text-[var(--m-body)]">
                  <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--m-lime)] text-[var(--m-dark)]">
                    <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span>
                    {item.bold && <strong className="font-bold text-[var(--m-dark)]">{item.bold}</strong>}
                    {item.rest}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${cardClass} on-dark order-1 flex flex-col gap-5 bg-[var(--m-dark)] text-white lg:order-2`}>
            <Eyebrow>Valor Promocional da Turma</Eyebrow>
            <div className="text-lg text-[var(--m-on-dark)]">
              <p className="mb-4">
                <s>De R$ 4.199,00</s> por apenas:
              </p>
              <p>12x de</p>
              <p className="my-1.5 whitespace-nowrap text-[clamp(3.25rem,7vw,5.75rem)] font-bold leading-none tracking-[-0.045em] tabular-nums text-white">
                R$ 124,11
              </p>
              <p>no cartão de crédito</p>
            </div>
            <p className="text-lg text-[var(--m-on-dark)]">
              Ou à vista com desconto:{" "}
              <strong className="whitespace-nowrap text-xl font-bold text-white">R$ 1.200,00</strong>
            </p>
            <a
              href={HOTMART_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[68px] items-center justify-center gap-3 rounded-full bg-[var(--m-lime)] px-6 text-xl font-bold text-[var(--m-dark)] transition-colors hover:bg-[var(--m-lime-hover)]"
            >
              Garantir minha vaga
              <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="flex flex-col gap-2 text-[15px] text-[var(--m-on-dark)]">
              <p>Vagas limitadas para garantir o suporte direto</p>
              <p className="flex items-start gap-2">
                <Lock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--m-lime)]" />
                Pagamento seguro • Acesso instantâneo à plataforma
              </p>
            </div>
            <div className="mt-auto flex flex-col gap-3 border-t border-[var(--m-line-dark)] pt-6 text-[17px]">
              <p className="flex items-start gap-3">
                <CalendarCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--m-lime)]" />
                <span>
                  <strong className="font-bold">Inscrições:</strong> {TURMA.inscricoes.abertura} até {TURMA.inscricoes.fim}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Flag aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--m-lime)]" />
                <span>
                  <strong className="font-bold">Início das aulas:</strong> {TURMA.inicioAulas.curto}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className={`${cardClass} mt-4 grid items-start gap-x-16 gap-y-5 bg-white lg:grid-cols-2`}>
          <h3 className="text-balance text-[clamp(1.625rem,2.7vw,2.375rem)] font-bold leading-[1.12] tracking-[-0.025em]">
            15 dias para conhecer a Mentoria por dentro.
          </h3>
          <div className="flex flex-col gap-5">
            <p className={`${textClass} text-[var(--m-body)]`}>
              Se durante os primeiros 15 dias de mentoria você achar que o
              conteúdo não é para você, que o método não faz sentido ou
              simplesmente não quiser continuar, basta solicitar o reembolso.
              Devolveremos 100% do seu investimento sem questionamentos e sem
              burocracia. O risco é todo nosso.
            </p>
            <ul className="flex flex-wrap gap-2.5 text-[15px] font-semibold">
              <li className="rounded-full bg-[var(--m-subtle)] px-4 py-2">Reembolso integral dentro do período</li>
              <li className="rounded-full bg-[var(--m-subtle)] px-4 py-2">Sem burocracia</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
