import { container, sectionPadding, textClass, titleClass } from "./ui";

const problems = [
  {
    num: "I.",
    title: "Você estuda, mas não consegue aplicar",
    body: "Consome conteúdo, conhece estratégias e acompanha o mercado, mas ainda encontra dificuldade para transformar conhecimento em execução.",
    tag: "Acúmulo de Teoria",
  },
  {
    num: "II.",
    title: "Você não confia na própria leitura",
    body: "Entra em operações ainda com dúvida e percebe, muitas vezes tarde demais, que fez uma entrada errada.",
    tag: "Insegurança Técnica",
  },
  {
    num: "III.",
    title: "Você depende da análise de terceiros",
    body: "Busca confirmação em grupos, redes sociais ou outros traders porque ainda não construiu segurança para tomar suas próprias decisões.",
    tag: "Falsa Autonomia",
  },
  {
    num: "IV.",
    title: "Você ganha, mas entrega tudo no final",
    body: "Tem bons dias ou boas operações, mas acaba entregando tudo que ganhou rapidamente e muitas vezes sem perceber.",
    tag: "Falta de Consistência",
  },
];

export function Diagnostic() {
  return (
    <section className={`${container} ${sectionPadding}`}>
      <div className="grid gap-x-20 gap-y-10 lg:grid-cols-2">
        <div className="sticky-column flex flex-col gap-5">
          <h2 className={titleClass}>
            Você não precisa de mais um setup.{" "}
            <span className="lg:block">
              <span className="marker">Precisa aprender a ler o mercado.</span>
            </span>
          </h2>
          <p className={`${textClass} text-[var(--m-body)]`}>
            Muitos traders passam anos acumulando cursos, estratégias e
            indicadores, mas continuam inseguros quando precisam tomar uma
            decisão sozinhos diante do gráfico. O problema nem sempre está na
            falta de conteúdo. Muitas vezes, está na falta de uma base capaz de
            conectar tudo o que você já aprendeu.
          </p>
        </div>

        <ul className="divide-y divide-[var(--m-border)]">
          {problems.map((problem) => (
            <li key={problem.num} className="flex gap-5 py-9 first:pt-0 last:pb-0 lg:py-12">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--m-dark)] text-base font-bold text-[var(--m-lime)]">
                {problem.num}
              </span>
              <div className="flex flex-col items-start gap-2.5">
                <h3 className="text-balance text-xl font-bold leading-[1.28] tracking-[-0.012em]">{problem.title}</h3>
                <p className={`${textClass} text-[var(--m-body)]`}>{problem.body}</p>
                <span className="rounded-full bg-[var(--m-subtle)] px-3 py-1 text-sm font-semibold text-[var(--m-bull)]">
                  {problem.tag}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="dashed-top mx-auto mt-12 max-w-[38rem] text-balance pt-8 text-center text-[clamp(1.1875rem,1.9vw,1.5rem)] font-semibold leading-[1.42] tracking-[-0.012em] lg:mt-16">
        A Mentoria Trader de Sucesso foi criada para transformar o conhecimento
        do mercado em um processo de leitura, análise, execução e evolução
        pessoal do trader.
      </p>
    </section>
  );
}
