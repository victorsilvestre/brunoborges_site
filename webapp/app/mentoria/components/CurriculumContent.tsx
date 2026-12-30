import { container, SectionHeader, sectionPadding, textClass } from "./ui";

const modules = [
  {
    title: "Leitura candle a candle",
    body: "Aprenda a interpretar o gráfico candle por candle e entender o que o preço está mostrando antes de pensar em uma operação.",
  },
  {
    title: "Fibonacci",
    body: "Entenda como utilizar a Fibonacci dentro do Método Trader de Sucesso para identificar regiões importantes de entrada, stop e alvo do preço.",
  },
  {
    title: "Pontos de parada",
    body: "Aprenda a identificar regiões em que o preço pode reagir ou deve buscar, entendendo como utilizar isso a seu favor nas operações.",
  },
  {
    title: "Padrões gráficos",
    body: "Identifique formações recorrentes no preço e aprenda a interpretá-las dentro do contexto do mercado, evitando leituras isoladas e sinais fora de contexto.",
  },
  {
    title: "Backtest do operacional",
    body: "Aprenda como estudar de forma estruturada, revisar operações, identificar padrões de acerto e erro e usar o histórico do mercado para evoluir o seu operacional.",
  },
  {
    title: "Gerenciamento de risco",
    body: "Aprenda a definir risco, exposição e relação entre perda e ganho para proteger seu capital e manter consistência no operacional.",
  },
];

const setups = [
  "Scalps TDS",
  "Scalps Certeiros",
  "Operando Região de 50%",
  "Operando Apenas M5",
  "Operando Setups",
  "Setup Cruzamento de Fibo",
  "Setup Leônidas",
  "Setup Responsivo",
  "2 Toques no Ponto de Parada",
  "Operando Negações",
  "Estratégia 40 Pontos",
  "Entrando e Saindo nos Alvos",
  "Parcial nos Alvos",
  "Alongando os Alvos",
  "Operando Nasdaq",
  "Operando Modo High End",
];

const subtitleClass =
  "text-balance text-[clamp(1.625rem,2.7vw,2.375rem)] font-bold leading-[1.12] tracking-[-0.025em]";

export function CurriculumContent() {
  return (
    <section id="conteudo" className={`${container} ${sectionPadding}`}>
      <SectionHeader eyebrow="Conteúdo Programado" title="Da leitura do gráfico à construção do seu operacional.">
        Ao longo da Mentoria, você passa por mais de 24 aulas extensas que
        mostram como estudar, interpretar e aplicar o Método Trader De Sucesso na
        prática. Primeiro, você aprende e domina os fundamentos. Depois, aprende
        a conectar leitura, contexto, estratégias e gestão de risco para
        desenvolver um operacional cada vez melhor.
      </SectionHeader>

      <div className="border-t-2 border-[var(--m-dark)] pt-9">
        <div className="flex max-w-[42rem] flex-col gap-3">
          <h3 className={subtitleClass}>Primeiro, você aprende a ler o mercado.</h3>
          <p className={`${textClass} text-[var(--m-body)]`}>
            Aqui você constrói os fundamentos que dão sentido ao gráfico e
            sustentam todo o Método Trader De Sucesso.
          </p>
        </div>
        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <div key={module.title} className="flex flex-col gap-2.5">
              <span aria-hidden="true" className="mb-2 h-1.5 w-12 rounded-full bg-[var(--m-lime)]" />
              <h4 className="text-[21px] font-bold leading-tight tracking-[-0.01em]">{module.title}</h4>
              <p className="text-pretty text-base leading-[1.62] text-[var(--m-body)]">{module.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-4">
        <div className="rounded-[28px] bg-[var(--m-dark)] p-7 text-white sm:p-10 lg:p-14">
          <div className="flex max-w-[44rem] flex-col gap-3">
            <h3 className={subtitleClass}>Depois, aprende a transformar leitura em decisão.</h3>
            <p className={`${textClass} text-[var(--m-on-dark)]`}>
              Com essa base construída, você conecta as peças do operacional e
              entende como aplicá-las em diferentes contextos e movimentos do
              mercado.
            </p>
          </div>
          <ul className="mt-9 flex flex-wrap gap-2.5">
            {setups.map((setup) => (
              <li
                key={setup}
                className="rounded-full border border-[var(--m-line-dark)] px-4 py-2 text-[15px] font-medium sm:px-5 sm:py-2.5 sm:text-base"
              >
                {setup}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid items-center gap-x-16 gap-y-6 rounded-[28px] bg-[var(--m-lime)] p-7 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div className="flex flex-col gap-5">
            <p className="w-fit rounded-full bg-[var(--m-dark)] px-4 py-1.5 text-[15px] font-semibold text-white">
              Princípio Fundamental
            </p>
            <h3 className="text-balance text-[clamp(1.75rem,3.1vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Não é sobre decorar estratégias. É sobre entender o que o mercado
              está mostrando.
            </h3>
          </div>
          <p className={textClass}>
            Ao dominar a base operacional, você deixa de depender de padrões
            soltos e passa a entender quando, onde e por que cada abordagem faz
            sentido. A partir daí, você utiliza as peças do método para escolher
            as entradas que melhor se encaixam no seu estilo operacional, tomando
            decisões mais assertivas.
          </p>
        </div>
      </div>
    </section>
  );
}
