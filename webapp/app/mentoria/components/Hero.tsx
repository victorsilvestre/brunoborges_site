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
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5">
          <Image
            src="/images/logo/logo-reduzida-horizontal-verde-fundo-claro.svg"
            alt="Trader Bruno Borges"
            width={217}
            height={82}
            className="h-11 w-auto"
          />
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[var(--m-body)]">
            <span className="rounded-full bg-[var(--m-lime)] px-3.5 py-1 font-semibold text-[var(--m-dark)]">
              Inscrições Abertas
            </span>
            Mentoria Trader de Sucesso
          </p>
        </header>

        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.12fr_1fr]">
          <div className="flex flex-col items-start justify-center gap-6 pt-5 lg:py-12">
            <h1 className="text-balance text-[clamp(2.25rem,4.4vw,3.625rem)] font-bold leading-[1.07] tracking-[-0.033em]">
              Aprenda a ler o que o gráfico está fazendo e{" "}
              <span className="marker">evolua como trader</span>
            </h1>
            <p className={`${textClass} text-[var(--m-body)] lg:text-lg lg:leading-[1.62]`}>
              Uma mentoria ao vivo de Price Action para quem quer construir uma
              leitura própria do mercado, entender o comportamento do preço e
              desenvolver um operacional com um método que já formou mais de
              1.400 Traders De Sucesso.
            </p>
            <div className="flex w-full flex-col gap-3 border-t border-[var(--m-border)] pt-5">
              <p className="flex items-center gap-2.5 text-base font-semibold">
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
              sizes="(min-width: 1024px) 360px, 280px"
              className="relative h-[400px] w-auto sm:h-[480px] lg:h-[570px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[var(--m-dark)] text-white">
        <dl
          className={`${container} info-strip grid grid-cols-2 gap-x-10 gap-y-6 py-7 md:grid-cols-3 lg:flex lg:justify-between`}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-sm text-[var(--m-on-dark)]">{stat.label}</dt>
              <dd className="mt-0.5 text-base font-bold leading-snug">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
