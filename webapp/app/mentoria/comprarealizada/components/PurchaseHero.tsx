import Image from "next/image";
import { ArrowRight, CalendarCheck, Mail, Users } from "lucide-react";
import { container, ExternalButton, Eyebrow, textClass } from "../../components/ui";
import { TURMA } from "../../config";
import { MEMBERS_AREA_URL } from "../config";

const highlights = [
  { icon: Mail, label: "Acesso à Plataforma", value: "Disponibilizado" },
  { icon: Users, label: "Comunidade", value: "Grupo da turma liberado" },
  { icon: CalendarCheck, label: "Primeira aula", value: TURMA.inicioAulas.curto },
];

const summary = [
  { label: "Turma", value: TURMA.nome },
  { label: "Início das aulas", value: TURMA.inicioAulas.comAno },
  { label: "Pagamento", value: "Hotmart Pay (Aprovado)" },
  { label: "Garantia", value: "15 Dias" },
  { label: "Acesso às gravações", value: "Vitalício" },
];

export function PurchaseHero() {
  return (
    <section className="bg-[var(--m-lime)]">
      <div className={`${container} pb-16 pt-6 lg:pb-24`}>
        <Image
          src="/images/logo/logo-reduzida-horizontal-preta-fundo-claro.svg"
          alt="Trader Bruno Borges"
          width={217}
          height={82}
          className="h-12 w-auto"
        />

        <div className="mt-10 grid grid-cols-1 items-center gap-x-16 gap-y-12 lg:mt-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow tone="dark">Pagamento Aprovado</Eyebrow>
            <h1 className="text-balance text-[clamp(2.375rem,4.9vw,4.125rem)] font-bold leading-[1.04] tracking-[-0.035em]">
              Boas-Vindas à Mentoria Trader de Sucesso{" "}
              <span className="mt-4 block text-[0.62em] leading-[1.15] tracking-[-0.025em]">Sua vaga está confirmada</span>
            </h1>
            <p className={`${textClass} lg:text-[19px]`}>
              Que bom ter você com a gente. A partir de agora você faz parte da
              família TDS. Logo abaixo está o passo a passo para acessar tudo, se
              organizar e chegar preparado.
            </p>
            <dl className="grid w-full gap-x-6 gap-y-5 border-t-2 border-[var(--m-dark)] pt-6 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3 sm:flex-col sm:gap-2">
                  <Icon aria-hidden="true" className="h-6 w-6 shrink-0" />
                  <div>
                    <dt className="text-[15px]">{label}</dt>
                    <dd className="text-[17px] font-bold leading-snug">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="on-dark rounded-[28px] bg-[var(--m-dark)] p-7 text-white sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-[26px] font-bold tracking-[-0.02em]">Resumo da matrícula</h2>
              <span className="text-base font-semibold text-[var(--m-lime)]">Mentoria TDS</span>
            </div>
            <dl className="mt-5">
              {summary.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4 border-t border-[var(--m-line-dark)] py-3.5 text-[17px]">
                  <dt className="text-[var(--m-on-dark)]">{label}</dt>
                  <dd className="text-right font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex items-center gap-5">
              <Image
                src="/images/qrcode/qrcode_AreaMembros.png"
                alt="QR Code de acesso à Área de Membros"
                width={112}
                height={112}
                className="h-24 w-24 shrink-0 rounded-[16px] bg-white p-2 sm:h-28 sm:w-28"
              />
              <div className="text-[15px] leading-[1.5] text-[var(--m-on-dark)]">
                <p className="text-lg font-bold text-white">Área de Membros</p>
                <p>
                  Aponte a câmera do celular ou clique no botão abaixo para
                  acessar a plataforma de aulas e materiais complementares.
                </p>
              </div>
            </div>
            <ExternalButton href={MEMBERS_AREA_URL} className="mt-7">
              Acessar Área de Membros
              <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
            </ExternalButton>
          </div>
        </div>
      </div>
    </section>
  );
}
