import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { buttonClass, container, titleClass } from "./ui";

/** Único botão que leva à oferta: quem chegou ao fim da página volta para o bloco de inscrição. */
export function BottomCTA() {
  return (
    <section className="on-dark bg-[var(--m-dark)] text-white">
      <div className={`${container} flex flex-col items-center gap-5 pb-10 pt-14 text-center lg:pt-20`}>
        <h3 className={`${titleClass} max-w-[42rem]`}>
          Aprenda a operar com clareza, segurança e tranquilidade na frente do
          gráfico.
        </h3>
        <p className="text-base text-[var(--m-on-dark)]">
          Mentoria Trader de Sucesso • Vagas limitadas por ordem de matrícula.
        </p>
        <a
          href="#inscricao"
          className={`group mt-1 ${buttonClass()}`}
        >
          Garantir Minha Vaga
          <ArrowUp aria-hidden="true" className="h-[18px] w-[18px] transition-transform group-hover:-translate-y-0.5" />
        </a>
        <Image
          src="/images/logo/logo-reduzida-horizontal-verde-fundo-escuro.svg"
          alt="Trader Bruno Borges"
          width={217}
          height={82}
          className="mt-10 h-12 w-auto"
        />
      </div>
    </section>
  );
}
