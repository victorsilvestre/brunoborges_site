import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { TURMA } from "../config";
import { container, textClass } from "./ui";

const stats = [
  { label: "Duração", value: "60 dias de mentoria" },
  { label: "Frequência", value: "3 aulas ao vivo/sem" },
  { label: "Carga", value: "+100h de conteúdo" },
  { label: "Acesso", value: "Acesso vitalício" },
  { label: "Alunos Formados", value: "+1.400" },
  { label: "Tempo de Mercado", value: "7+ anos" },
];

export function Hero() {
  return (
    <>
      <section className={container}>
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-6">
          <Image
            src="/images/logo/logo-reduzida-horizontal-verde-fundo-claro.svg"
            alt="Trader Bruno Borges"
            width={217}
            height={82}
            className="h-12 w-auto"
          />
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-[var(--m-body)]">
            <span className="rounded-full bg-[var(--m-lime)] px-4 py-1.5 font-semibold text-[var(--m-dark)]">
              Inscrições Abertas
            </span>
            Mentoria Trader de Sucesso
          </p>
        </header>

        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.08fr_1fr]">
          <div className="flex flex-col items-start justify-center gap-7 pt-6 lg:py-14">
            <h1 className="text-balance text-[clamp(2.5rem,4.9vw,4.125rem)] font-bold leading-[1.04] tracking-[-0.035em]">
              Pare de tentar adivinhar o lado do mercado.{" "}
              <span className="marker">Aprenda a ler o que o gráfico está mostrando.</span>
            </h1>
            <p className={`${textClass} text-[var(--m-body)] lg:text-[19px]`}>
              Uma mentoria ao vivo de Price Action para quem quer construir uma
              leitura própria do mercado, entender o comportamento do preço e
              desenvolver um operacional com um método que já formou mais de
              1.400 Traders De Sucesso.
            </p>
            <div className="flex w-full flex-col gap-4 border-t border-[var(--m-border)] pt-6">
              <p className="flex items-center gap-2.5 text-[17px] font-semibold">
                <BadgeCheck aria-hidden="true" className="h-6 w-6 shrink-0 fill-[var(--m-lime)]" />
                Método 100% Validado
              </p>
              <p className="text-pretty text-base leading-relaxed text-[var(--m-body)]">
                Próxima turma com vagas limitadas. Inscrições abertas até{" "}
                <strong className="font-bold text-[var(--m-dark)]">{TURMA.inscricoes.fim}</strong>{" "}
                ou enquanto houver vagas.
              </p>
            </div>
          </div>

          {/* A foto passa da borda de cima do painel. */}
          <div className="relative flex items-end justify-center">
            <div className="absolute inset-x-0 bottom-0 top-[14%] rounded-t-[32px] bg-[var(--m-lime)]" />
            <Image
              src="/images/mentoria/bruno-hero.webp"
              alt="Bruno Borges"
              width={832}
              height={1400}
              preload
              sizes="(min-width: 1024px) 420px, 320px"
              className="relative h-[460px] w-auto sm:h-[560px] lg:h-[660px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[var(--m-dark)] text-white">
        <div className={`${container} py-9`}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[15px] text-[var(--m-on-dark)]">{stat.label}</dt>
                <dd className="mt-1 text-lg font-bold leading-snug text-[var(--m-lime)]">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-7 border-t border-[var(--m-line-dark)] pt-5 text-[15px] text-[var(--m-on-dark)]">
            Método Validado <span aria-hidden="true" className="px-1.5">{"//"}</span> Índice &amp; Dólar &amp; Nasdaq &amp; Ouro
          </p>
        </div>
      </section>
    </>
  );
}
