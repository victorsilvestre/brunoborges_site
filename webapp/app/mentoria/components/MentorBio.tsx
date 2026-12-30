import Image from "next/image";
import { container, sectionPadding, textClass, titleClass } from "./ui";

const metrics = [
  { value: "7+ anos", label: "No Mercado Vivo" },
  { value: "+1.400", label: "Alunos Formados" },
  { value: "5 setups", label: "Autorais" },
];

export function MentorBio() {
  return (
    <section id="mentor" className="bg-[var(--m-dark)] text-white">
      <div className={`${container} ${sectionPadding} grid items-center gap-x-20 gap-y-10 lg:grid-cols-[0.78fr_1fr]`}>
        <figure>
          <div className="relative mb-3 mr-3">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-[var(--m-lime)]" />
            <Image
              src="/images/mentoria/mentor-bio.png"
              alt="Bruno Borges sentado à mesa de trabalho"
              width={1223}
              height={1286}
              sizes="(min-width: 1024px) 440px, 90vw"
              className="relative aspect-square w-full rounded-[28px] object-cover"
            />
          </div>
          <figcaption className="pt-4 text-[15px] text-[var(--m-on-dark)]">
            <span className="block text-xl font-bold tracking-[-0.02em] text-white">Bruno Borges</span>
            Especialista em Price Action • Criador do Método TDS
          </figcaption>
        </figure>

        <div className="flex flex-col gap-5">
          <h2 className={titleClass}>Escolha seu mentor pelo que ele pode te ensinar</h2>
          <div className={`${textClass} flex flex-col gap-4 text-[var(--m-on-dark)] [&_strong]:font-semibold [&_strong]:text-white`}>
            <p>
              Com mais de 7 anos dedicados ao day trade e ao estudo da
              movimentação do preço, Bruno Borges desenvolveu uma forma de operar
              baseada em leitura e contexto de mercado, que facilitam a tomada de
              decisão.
            </p>
            <p>
              Criador de estratégias e setups autorais como{" "}
              <strong>Preguiçoso, Teimoso, Leônidas, Responsivo</strong> e o{" "}
              <strong>Cruzamento de Fibonacci</strong> —, Bruno já ensinou e
              acompanhou mais de 1.400 alunos na construção de uma leitura mais
              clara e independente do mercado.
            </p>
            <p>
              Sem promessas fáceis, fórmulas prontas ou dependência de
              indicadores. O foco está em entender o que o preço está mostrando e
              desenvolver uma leitura capaz de auxiliar o trader em todas as
              operações.
            </p>
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-4 border-t border-[var(--m-line-dark)] pt-6">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm leading-snug text-[var(--m-on-dark)]">{metric.label}</dt>
                <dd className="text-[clamp(1.25rem,2.1vw,1.625rem)] font-bold leading-tight tracking-[-0.025em] text-[var(--m-lime)]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
