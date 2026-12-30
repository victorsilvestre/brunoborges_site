import { SESSAO } from "../../salaeducacional/config";
import { container, SectionHeader, sectionPadding, textClass } from "./ui";

const pillars = [
  {
    num: "01.",
    title: "Mentoria ao vivo",
    body: "Durante 60 dias, você participa de aulas ao vivo três vezes por semana diretamente com Bruno Borges, construindo o Método TDS do básico ao avançado com tempo para tirar dúvidas e aprofundar cada detalhe do movimento.",
    footer: "+100h de conteúdo ao vivo",
    badge: null,
    card: "lg:col-span-3 bg-[var(--m-dark)] text-white",
    text: "text-[var(--m-on-dark)]",
  },
  {
    num: "02.",
    title: "Sala Educacional",
    body: `Durante 30 dias, acompanhe Bruno das ${SESSAO.inicio} às ${SESSAO.fim} analisando o mercado ao vivo e mostrando, em cenários reais de abertura e volatilidade, os conceitos estudados na Mentoria — reforçando a prática da leitura em tempo real.`,
    footer: `Segunda a Sexta, ${SESSAO.inicio} às ${SESSAO.fim}`,
    badge: "Bônus Exclusivo",
    card: "lg:col-span-2 bg-[var(--m-lime)]",
    text: "text-[var(--m-dark)]",
  },
  {
    num: "03.",
    title: "Aulas aprofundadas",
    body: "Replays de mercado, análises e estudos de contexto ajudam você a revisar operações, testar leituras e entender com mais profundidade como o método se comporta em diferentes situações do mercado.",
    footer: "Teoria & Prática",
    badge: null,
    card: "lg:col-span-2 bg-white",
    text: "text-[var(--m-body)]",
  },
  {
    num: "04.",
    title: "Acompanhamento contínuo",
    body: "Tire dúvidas diretamente com Bruno, participe do grupo exclusivo da turma e mantenha acesso vitalício às gravações para revisar aulas, análises e situações específicas de mercado sempre que precisar.",
    footer: "suporte, comunidade e acesso vitalício",
    badge: null,
    card: "lg:col-span-3 bg-white",
    text: "text-[var(--m-body)]",
  },
];

export function LearningPillars() {
  return (
    <section id="funcionamento" className="bg-[var(--m-subtle)]">
      <div className={`${container} ${sectionPadding}`}>
        <SectionHeader
          eyebrow="Muito além das aulas gravadas"
          title="Você aprende o método e entende como o gráfico se comporta."
        >
          A Mentoria Trader De Sucesso combina conteúdo estruturado e contato
          frequente com situações reais, que acontecem todos os dias no mercado,
          para transformar conhecimento em leitura aplicável no gráfico.
        </SectionHeader>

        <div className="grid gap-4 lg:grid-cols-5">
          {pillars.map((pillar) => (
            <article key={pillar.num} className={`flex flex-col gap-4 rounded-[28px] p-7 sm:p-10 ${pillar.card}`}>
              <div className="flex min-h-9 flex-wrap items-center justify-between gap-3">
                <span className="text-xl font-bold">{pillar.num}</span>
                {pillar.badge && (
                  <span className="rounded-full bg-[var(--m-dark)] px-4 py-1.5 text-[15px] font-semibold text-white">
                    {pillar.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-auto pt-4 text-balance text-[clamp(1.75rem,2.7vw,2.375rem)] font-bold leading-[1.1] tracking-[-0.025em] lg:pt-12">
                {pillar.title}
              </h3>
              <p className={`${textClass} ${pillar.text}`}>{pillar.body}</p>
              <p className="text-base font-bold">{pillar.footer}</p>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-[60rem] text-pretty text-[clamp(1.25rem,2vw,1.625rem)] font-semibold leading-[1.42] tracking-[-0.01em]">
          O objetivo não é fazer você depender do mentor. É ensinar você a
          construir uma leitura própria do mercado seguindo um método validado
          por mais de 1.400 Traders de Sucesso.
        </p>
      </div>
    </section>
  );
}
