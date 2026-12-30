import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { container, Eyebrow, titleClass } from "./ui";

/** Único botão que leva à oferta: quem chegou ao fim da página volta para o bloco de inscrição. */
export function BottomCTA() {
  return (
    <section className="on-dark bg-[var(--m-dark)] text-white">
      <div className={`${container} flex flex-col items-center gap-6 pb-12 pt-16 text-center lg:pt-24`}>
        <Eyebrow>Inscrições Abertas</Eyebrow>
        <h3 className={`${titleClass} max-w-[56rem]`}>
          Aprenda a operar com clareza, segurança e tranquilidade na frente do
          gráfico.
        </h3>
        <p className="text-[17px] text-[var(--m-on-dark)]">
          Mentoria Trader de Sucesso • Vagas limitadas por ordem de matrícula.
        </p>
        <a
          href="#inscricao"
          className="group mt-2 flex min-h-[64px] items-center justify-center gap-3 rounded-full bg-[var(--m-lime)] px-9 text-lg font-bold text-[var(--m-dark)] transition-colors hover:bg-[var(--m-lime-hover)]"
        >
          Garantir Minha Vaga
          <ArrowUp aria-hidden="true" className="h-5 w-5 transition-transform group-hover:-translate-y-1" />
        </a>
        <Image
          src="/images/logo/logo-reduzida-horizontal-verde-fundo-escuro.svg"
          alt="Trader Bruno Borges"
          width={217}
          height={82}
          className="mt-14 h-14 w-auto"
        />
      </div>
    </section>
  );
}
