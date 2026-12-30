import {
  Activity,
  ArrowLeftRight,
  ChartPie,
  Crosshair,
  Gem,
  Globe,
  Percent,
  Pointer,
  Puzzle,
  Ruler,
  Shuffle,
  Swords,
  Timer,
  TrendingUp,
  Undo2,
  Zap,
} from "lucide-react";
import { container, sectionPadding, subtitleClass, textClass, titleClass } from "./ui";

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
  { icon: Zap, name: "Scalps TDS" },
  { icon: Crosshair, name: "Scalps Certeiros" },
  { icon: Percent, name: "Operando Região de 50%" },
  { icon: Timer, name: "Operando Apenas M5" },
  { icon: Puzzle, name: "Operando Setups" },
  { icon: Shuffle, name: "Setup Cruzamento de Fibo" },
  { icon: Swords, name: "Setup Leônidas" },
  { icon: Activity, name: "Setup Responsivo" },
  { icon: Pointer, name: "2 Toques no Ponto de Parada" },
  { icon: Undo2, name: "Operando Negações" },
  { icon: Ruler, name: "Estratégia 40 Pontos" },
  { icon: ArrowLeftRight, name: "Entrando e Saindo nos Alvos" },
  { icon: ChartPie, name: "Parcial nos Alvos" },
  { icon: TrendingUp, name: "Alongando os Alvos" },
  { icon: Globe, name: "Operando Nasdaq" },
  { icon: Gem, name: "Operando Modo High End" },
];

export function CurriculumContent() {
  return (
    <section id="conteudo" className={`${container} ${sectionPadding}`}>
      <div className="mb-10 flex flex-col gap-4 lg:mb-12 lg:items-center lg:text-center">
        <h2 className={titleClass}>
          Da leitura do gráfico à construção do seu operacional.{" "}
          <span className="lg:block">
            <span className="marker">Entenda o conteúdo da Mentoria TDS.</span>
          </span>
        </h2>
        <p className={`${textClass} max-w-[54rem] text-[var(--m-body)]`}>
          Ao longo da Mentoria, você passa por mais de 24 aulas extensas que
          mostram como estudar, interpretar e aplicar o Método Trader De Sucesso
          na prática. Primeiro, você aprende e domina os fundamentos. Depois,
          aprende a conectar leitura, contexto, estratégias e gestão de risco
          para desenvolver um operacional cada vez melhor.
        </p>
      </div>

      <div className="border-t-2 border-[var(--m-dark)] pt-8">
        <div className="flex max-w-[40rem] flex-col gap-2.5">
          <h3 className={subtitleClass}>Primeiro, você aprende a ler o mercado.</h3>
          <p className={`${textClass} text-[var(--m-body)]`}>
            Aqui você constrói os fundamentos que dão sentido ao gráfico e
            sustentam todo o Método Trader De Sucesso.
          </p>
        </div>
        <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <div key={module.title} className="flex flex-col gap-2">
              <span aria-hidden="true" className="mb-1.5 h-1 w-10 rounded-full bg-[var(--m-lime)]" />
              <h4 className="text-lg font-bold leading-tight tracking-[-0.01em]">{module.title}</h4>
              <p className="text-pretty text-base leading-[1.6] text-[var(--m-body)]">{module.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 border-t-2 border-[var(--m-dark)] pt-8">
        <div className="flex max-w-[40rem] flex-col gap-2.5">
          <h3 className={subtitleClass}>Depois, aprende a transformar leitura em decisão.</h3>
          <p className={`${textClass} text-[var(--m-body)]`}>
            Com essa base construída, você conecta as peças do operacional e
            entende como aplicá-las em diferentes contextos e movimentos do
            mercado.
          </p>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 sm:gap-x-12">
          {setups.map(({ icon: Icon, name }) => (
            <li
              key={name}
              className="flex items-center gap-3 border-b border-[var(--m-border)] py-3 text-[15px] font-semibold leading-snug sm:gap-4 sm:text-[17px]"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--m-lime-soft)] sm:h-10 sm:w-10"
              >
                <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 grid items-center gap-x-16 gap-y-4 rounded-[28px] bg-[var(--m-lime)] p-7 sm:p-10 lg:grid-cols-2">
        <h3 className="text-balance text-[clamp(1.5rem,2.5vw,2.125rem)] font-bold leading-[1.14] tracking-[-0.025em]">
          Não é sobre decorar estratégias. É sobre entender o que o mercado está
          mostrando.
        </h3>
        <p className="text-pretty text-base leading-[1.62]">
          Ao dominar a base operacional, você deixa de depender de padrões soltos
          e passa a entender quando, onde e por que cada abordagem faz sentido. A
          partir daí, você utiliza as peças do método para escolher as entradas
          que melhor se encaixam no seu estilo operacional, tomando decisões mais
          assertivas.
        </p>
      </div>
    </section>
  );
}
