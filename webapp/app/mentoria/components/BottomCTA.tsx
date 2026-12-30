import Image from "next/image";
import { ArrowRight, ArrowUp } from "lucide-react";
import { LISTA_ESPERA_ID, type InscricoesStatus } from "@/site.config";
import { STATUS_CONTENT } from "./statusContent";
import { buttonClass, container, titleClass } from "./ui";

/** Com a compra liberada, o botão volta para a oferta. Sem ela, abre a lista de espera. */
export function BottomCTA({ status }: { status: InscricoesStatus }) {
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
        {STATUS_CONTENT[status].waitlist ? (
          <a href={`#${LISTA_ESPERA_ID}`} className={`mt-1 ${buttonClass()}`}>
            Entrar na lista de espera
            <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
          </a>
        ) : (
          <a href="#inscricao" className={`group mt-1 ${buttonClass()}`}>
            Garantir Minha Vaga
            <ArrowUp aria-hidden="true" className="h-[18px] w-[18px] transition-transform group-hover:-translate-y-0.5" />
          </a>
        )}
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
