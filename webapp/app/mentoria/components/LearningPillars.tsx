import { MessagesSquare, MonitorPlay, Radio, Rewind } from "lucide-react";
import { SESSAO } from "../../salaeducacional/config";
import { container, SectionHeader, sectionPadding } from "./ui";

const pillars = [
  {
    num: "01.",
    icon: MonitorPlay,
    title: "Mentoria ao vivo",
    body: "Durante 60 dias, você participa de aulas ao vivo três vezes por semana diretamente com Bruno Borges, construindo o Método TDS do básico ao avançado com tempo para tirar dúvidas e aprofundar cada detalhe do movimento.",
    footer: "+100h de conteúdo ao vivo",
  },
  {
    num: "02.",
    icon: Radio,
    title: "Sala Educacional",
    body: `No segundo mês da mentoria, acompanhe Bruno por 30 dias, das ${SESSAO.inicio} às ${SESSAO.fim}, analisando o mercado ao vivo e mostrando, em cenários reais de abertura e volatilidade, os conceitos estudados na Mentoria — reforçando a prática da leitura em tempo real.`,
    footer: `Segunda a Sexta, ${SESSAO.inicio} às ${SESSAO.fim}`,
    badge: "Bônus Exclusivo",
  },
  {
    num: "03.",
    icon: Rewind,
    title: "Aulas aprofundadas",
    body: "Replays de mercado, análises e estudos de contexto ajudam você a revisar operações, testar leituras e entender com mais profundidade como o método se comporta em diferentes situações do mercado.",
    footer: "Teoria & Prática",
  },
  {
    num: "04.",
    icon: MessagesSquare,
    title: "Acompanhamento contínuo",
    body: "Tire dúvidas diretamente com Bruno, participe do grupo exclusivo da turma e mantenha acesso vitalício às gravações para revisar aulas, análises e situações específicas de mercado sempre que precisar.",
    footer: "suporte, comunidade e acesso vitalício",
  },
];

/* Os cantos de fora são bem redondos e os de dentro quase retos: as peças formam um desenho só. */
const corners = [
  "rounded-t-[36px] md:rounded-tr-[10px]",
  "md:rounded-tr-[36px]",
  "",
  "",
];

export function LearningPillars() {
  return (
    <section id="funcionamento" className="bg-[var(--m-subtle)]">
      <div className={`${container} ${sectionPadding}`}>
        <SectionHeader title="Você aprende o método e entende como o gráfico se comporta.">
          A Mentoria Trader De Sucesso combina conteúdo estruturado e contato
          frequente com situações reais, que acontecem todos os dias no mercado,
          para transformar conhecimento em leitura aplicável no gráfico.
        </SectionHeader>

        <div className="grid gap-1.5 md:grid-cols-2">
          {pillars.map(({ num, icon: Icon, title, body, footer, badge }, i) => (
            <article
              key={num}
              className={`flex gap-4 rounded-[10px] p-6 sm:gap-5 sm:p-7 ${corners[i]} ${
                badge ? "bg-[var(--m-lime-soft)]" : "bg-white"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  badge ? "bg-[var(--m-dark)] text-[var(--m-lime)]" : "bg-[var(--m-subtle)] text-[var(--m-bull)]"
                }`}
              >
                <Icon className="h-[22px] w-[22px]" />
              </span>
              <div className="flex flex-col items-start gap-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <h3 className="text-xl font-bold leading-[1.28] tracking-[-0.012em]">
                    {num} {title}
                  </h3>
                  {badge && (
                    <span className="rounded-full bg-[var(--m-dark)] px-3 py-0.5 text-[13px] font-semibold text-white">
                      {badge}
                    </span>
                  )}
                </div>
                <p className={`text-pretty text-base leading-[1.6] ${badge ? "" : "text-[var(--m-body)]"}`}>{body}</p>
                <p className="mt-auto pt-1 text-[15px] font-semibold">{footer}</p>
              </div>
            </article>
          ))}
          <p className="text-pretty rounded-[10px] rounded-b-[36px] bg-[var(--m-dark)] px-6 py-6 text-base font-medium leading-[1.6] text-white sm:px-9 md:col-span-2 md:text-lg md:leading-[1.55]">
            O objetivo não é fazer você depender do mentor. É ensinar você a
            construir uma leitura própria do mercado seguindo um método validado
            por mais de 1.400 Traders de Sucesso.
          </p>
        </div>
      </div>
    </section>
  );
}
