import { container, Eyebrow, sectionPadding, textClass, titleClass } from "./ui";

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
      <div className="grid gap-x-20 gap-y-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6 self-start lg:sticky lg:top-16">
          <Eyebrow>O Obstáculo Real</Eyebrow>
          <h2 className={titleClass}>
            Você não precisa de mais um setup.{" "}
            <span className="marker">Precisa aprender a ler o mercado.</span>
          </h2>
          <p className={`${textClass} text-[var(--m-body)] lg:text-lg lg:leading-[1.65]`}>
            Muitos traders passam anos acumulando cursos, estratégias e
            indicadores, mas continuam inseguros quando precisam tomar uma
            decisão sozinhos diante do gráfico. O problema nem sempre está na
            falta de conteúdo. Muitas vezes, está na falta de uma base capaz de
            conectar tudo o que você já aprendeu.
          </p>
        </div>

        <ul className="divide-y divide-[var(--m-border)]">
          {problems.map((problem) => (
            <li key={problem.num} className="flex gap-5 py-8 first:pt-0 last:pb-0">
              <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[var(--m-dark)] text-lg font-bold text-[var(--m-lime)]">
                {problem.num}
              </span>
              <div className="flex flex-col items-start gap-3">
                <h3 className="text-balance text-[23px] font-bold leading-[1.25] tracking-[-0.015em]">{problem.title}</h3>
                <p className={`${textClass} text-[var(--m-body)]`}>{problem.body}</p>
                <span className="rounded-full bg-[var(--m-subtle)] px-3.5 py-1 text-[15px] font-semibold text-[var(--m-bull)]">
                  {problem.tag}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-14 text-pretty border-t-2 border-[var(--m-dark)] pt-9 text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-[1.36] tracking-[-0.015em] lg:mt-20">
        A Mentoria Trader de Sucesso foi criada para transformar o conhecimento
        do mercado em um processo de leitura, análise, execução e evolução
        pessoal do trader.
      </p>
    </section>
  );
}
