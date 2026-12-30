import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { container, ExternalButton, Eyebrow, textClass } from "../../components/ui";
import { MENTORIA } from "@/site.config";
import { MEMBERS_AREA_URL } from "../config";

const highlights = [
  { label: "Acesso à Plataforma", value: "Disponibilizado" },
  { label: "Comunidade", value: "Grupo da turma liberado" },
  { label: "Primeira aula", value: MENTORIA.turma.inicioAulas.curto },
];

const summary = [
  { label: "Turma", value: MENTORIA.turma.nome },
  { label: "Início das aulas", value: MENTORIA.turma.inicioAulas.comAno },
  { label: "Pagamento", value: "Hotmart Pay (Aprovado)" },
  { label: "Garantia", value: "15 Dias" },
  { label: "Acesso às gravações", value: "Vitalício" },
];

export function PurchaseHero() {
  return (
    <>
      <section className={`${container} pb-12 lg:pb-16`}>
        <header className="py-5">
          <Image
            src="/images/logo/logo-reduzida-horizontal-verde-fundo-claro.svg"
            alt="Trader Bruno Borges"
            width={217}
            height={82}
            className="h-11 w-auto"
          />
        </header>

        <div className="grid grid-cols-1 items-center gap-x-16 gap-y-10 pt-5 lg:grid-cols-[1.12fr_1fr] lg:pt-8">
          <div className="flex flex-col items-start gap-5">
            <Eyebrow>Pagamento Aprovado</Eyebrow>
            <h1 className="text-balance text-[clamp(2.25rem,4.4vw,3.625rem)] font-bold leading-[1.07] tracking-[-0.033em]">
              <span className="marker">Boas-Vindas</span> à Mentoria Trader de Sucesso{" "}
              <span className="mt-3 block text-[0.5em] leading-[1.2] tracking-[-0.02em]">Sua vaga está confirmada</span>
            </h1>
            <p className={`${textClass} text-[var(--m-body)] lg:text-lg lg:leading-[1.62]`}>
              Que bom ter você com a gente. A partir de agora você faz parte da
              família TDS. Logo abaixo está o passo a passo para acessar tudo, se
              organizar e chegar preparado.
            </p>
          </div>

          <div className="on-dark rounded-[28px] bg-[var(--m-dark)] p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-xl font-bold tracking-[-0.015em]">Resumo da matrícula</h2>
              <span className="text-[15px] font-semibold text-[var(--m-lime)]">Mentoria TDS</span>
            </div>
            <dl className="mt-4">
              {summary.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4 border-t border-[var(--m-line-dark)] py-2.5 text-base">
                  <dt className="text-[var(--m-on-dark)]">{label}</dt>
                  <dd className="text-right font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex items-center gap-4">
              <Image
                src="/images/qrcode/qrcode_AreaMembros.png"
                alt="QR Code de acesso à Área de Membros"
                width={96}
                height={96}
                className="h-24 w-24 shrink-0 rounded-[14px] bg-white p-1.5"
              />
              <div className="text-[15px] leading-[1.5] text-[var(--m-on-dark)]">
                <p className="text-base font-bold text-white">Área de Membros</p>
                <p>
                  Aponte a câmera do celular ou clique no botão abaixo para
                  acessar a plataforma de aulas e materiais complementares.
                </p>
              </div>
            </div>
            <ExternalButton href={MEMBERS_AREA_URL} className="mt-5 w-full sm:w-fit">
              Acessar Área de Membros
              <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
            </ExternalButton>
          </div>
        </div>
      </section>

      <section className="bg-[var(--m-subtle)]">
        <dl className={`${container} info-strip grid gap-x-10 gap-y-4 py-6 sm:grid-cols-3`}>
          {highlights.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-[var(--m-body)]">{label}</dt>
              <dd className="mt-0.5 text-base font-bold leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
