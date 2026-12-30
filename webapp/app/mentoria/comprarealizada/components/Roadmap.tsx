import { ArrowRight, Check } from "lucide-react";
import { container, ExternalButton, Eyebrow, sectionPadding, textClass, titleClass } from "../../components/ui";
import { MEMBERS_AREA_URL } from "../config";

const phases = [
    {
        badge: "Fase 01 · Construa a base",
        title: "Aprenda a entender o que o gráfico está mostrando.",
        description:
            "Tudo começa pelos fundamentos que sustentam o Método TDS. Você aprende a interpretar o preço, reconhecer regiões importantes e entender o contexto antes de pensar em qualquer estratégia.",
        bullets: [
            "Leitura candle a candle",
            "Fibonacci e pontos de parada",
            "Padrões gráficos e contexto",
            "Gerenciamento de risco",
            "Como estudar o mercado com backtest",
        ],
    },
    {
        badge: "Fase 02 · Amplie seu repertório",
        title: "Conheça estratégias e setups construídos a partir dessa leitura.",
        description:
            "Com a base formada, você começa a entender diferentes formas de aplicar a leitura do mercado. Entram aqui estratégias, setups autorais e variações operacionais que ajudam a enxergar oportunidades em diferentes contextos.",
        bullets: [
            "Setups como Leônidas e Responsivo",
            "Cruzamento de Fibonacci",
            "Scalps e operações em regiões de 50%",
            "Negações, dois toques e outros contextos",
            "Diferentes formas de entrada, parcial e alvo",
        ],
    },
    {
        badge: "Fase 03 · Leve para a prática",
        title: "Aplique, revise, tire dúvidas e desenvolva sua própria leitura.",
        description:
            "O aprendizado ganha profundidade quando você começa a observar o método em situações reais, revisar operações e discutir suas dúvidas. É nessa etapa que as peças começam a se conectar ao seu próprio operacional.",
        bullets: [
            "Aulas e análises ao vivo",
            "Replays e estudos de mercado",
            "Sala Educacional com mercado aberto",
            "Revisão de operações e contextos",
            "Dúvidas diretamente com Bruno",
        ],
    },
];

export function Roadmap() {
    return (
        <section id="cronograma" className="on-dark bg-[var(--m-dark)] text-white">
            <div className={`${container} ${sectionPadding}`}>
                <div className="mb-10 grid items-end gap-x-16 gap-y-5 lg:mb-14 lg:grid-cols-2">
                    <div className="flex flex-col gap-5">
                        <Eyebrow>O Que Vem Pela Frente</Eyebrow>
                        <h2 className={titleClass}>Da construção da base à aplicação do Método TDS no mercado.</h2>
                    </div>
                    <p className={`${textClass} text-[var(--m-on-dark)]`}>
                        Ao longo da Mentoria, você vai avançar por diferentes etapas de aprendizado: primeiro entende os fundamentos da leitura, depois amplia seu repertório com estratégias e setups, e então leva tudo isso para a prática com análise, revisão e acompanhamento.
                    </p>
                </div>

                <ol className="grid gap-x-10 gap-y-12 lg:grid-cols-3">
                    {phases.map((phase) => (
                        <li key={phase.badge} className="flex flex-col gap-4 border-t-4 border-[var(--m-lime)] pt-6">
                            <p className="text-base font-bold text-[var(--m-lime)]">{phase.badge}</p>
                            <h3 className="text-balance text-2xl font-bold leading-[1.2] tracking-[-0.02em]">{phase.title}</h3>
                            <p className="text-pretty text-base leading-[1.62] text-[var(--m-on-dark)]">{phase.description}</p>
                            <ul className="mt-auto flex flex-col gap-2.5 pt-3 text-base font-medium">
                                {phase.bullets.map((bullet) => (
                                    <li key={bullet} className="flex items-start gap-2.5">
                                        <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--m-lime)]" strokeWidth={2.6} />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ol>

                <div className="mt-14 flex flex-col gap-x-14 gap-y-7 rounded-[28px] bg-[var(--m-lime)] p-7 text-[var(--m-dark)] sm:p-10 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex max-w-[42rem] flex-col gap-3">
                        <h4 className="text-balance text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.15] tracking-[-0.025em]">
                            Você não precisa passar por esse processo sozinho.
                        </h4>
                        <p className="text-pretty text-[17px] leading-[1.6]">
                            O grupo da turma será um dos principais canais para acompanhar avisos, compartilhar dúvidas e manter contato com Bruno e com os outros alunos ao longo da Mentoria.
                        </p>
                    </div>
                    <ExternalButton href={MEMBERS_AREA_URL} tone="dark" className="shrink-0 px-8">
                        Entrar no Grupo da Turma
                        <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                    </ExternalButton>
                </div>
            </div>
        </section>
    );
}
