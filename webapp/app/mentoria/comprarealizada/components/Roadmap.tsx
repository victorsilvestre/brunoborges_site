import { ArrowRight, Check } from "lucide-react";
import { container, ExternalButton, sectionPadding, textClass, titleClass } from "../../components/ui";
import { MEMBERS_AREA_URL } from "../config";

const phases = [
    {
        num: "Fase 01",
        name: "Construa a base",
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
        num: "Fase 02",
        name: "Amplie seu repertório",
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
        num: "Fase 03",
        name: "Leve para a prática",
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

/* As fases vão ganhando cor: o contraste acompanha o avanço do aluno. */
const looks = [
    {
        card: "rounded-t-[32px] lg:rounded-tr-[10px] bg-white",
        pill: "bg-[var(--m-subtle)] text-[var(--m-bull)]",
        body: "text-[var(--m-body)]",
        line: "border-[var(--m-border)]",
        check: "text-[var(--m-bull)]",
    },
    {
        card: "bg-[var(--m-lime-soft)]",
        pill: "bg-[var(--m-dark)] text-white",
        body: "",
        line: "border-[#B7CD66]",
        check: "",
    },
    {
        card: "lg:rounded-tr-[32px] bg-[var(--m-dark)] text-white",
        pill: "bg-[var(--m-lime)] text-[var(--m-dark)]",
        body: "text-[var(--m-on-dark)]",
        line: "border-[var(--m-line-dark)]",
        check: "text-[var(--m-lime)]",
    },
];

export function Roadmap() {
    return (
        <section id="cronograma" className="bg-[var(--m-subtle)]">
            <div className={`${container} ${sectionPadding}`}>
                <div className="mb-8 flex flex-col gap-3 lg:mb-10 lg:items-center lg:text-center">
                    <h2 className={`${titleClass} lg:max-w-[44rem]`}>Da construção da base à aplicação do Método TDS no mercado.</h2>
                    <p className={`${textClass} max-w-[54rem] text-[var(--m-body)]`}>
                        Ao longo da Mentoria, você vai avançar por diferentes etapas de aprendizado: primeiro entende os fundamentos da leitura, depois amplia seu repertório com estratégias e setups, e então leva tudo isso para a prática com análise, revisão e acompanhamento.
                    </p>
                </div>

                <ol className="grid gap-1.5 lg:grid-cols-3">
                    {phases.map((phase, i) => (
                        <li key={phase.num} className={`flex flex-col gap-3 rounded-[10px] p-6 sm:p-7 lg:row-span-4 lg:grid lg:grid-rows-subgrid ${looks[i].card}`}>
                            <p className="flex items-center gap-3">
                                <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${looks[i].pill}`}>{phase.num}</span>
                                <span className="text-xl font-bold leading-tight tracking-[-0.015em]">{phase.name}</span>
                            </p>
                            <h3 className="text-pretty text-[17px] font-semibold leading-[1.4]">{phase.title}</h3>
                            <p className={`text-pretty text-[15px] leading-[1.6] ${looks[i].body}`}>{phase.description}</p>
                            <ul className={`mt-1 flex flex-col gap-1.5 border-t pt-4 text-[15px] font-medium ${looks[i].line}`}>
                                {phase.bullets.map((bullet) => (
                                    <li key={bullet} className="flex items-start gap-2.5">
                                        <Check aria-hidden="true" className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${looks[i].check}`} strokeWidth={2.6} />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ol>

                <div className="mt-1.5 flex flex-col gap-x-12 gap-y-5 rounded-[10px] rounded-b-[32px] bg-white p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex max-w-[42rem] flex-col gap-1.5">
                        <h4 className="text-balance text-xl font-bold leading-[1.28] tracking-[-0.012em]">
                            Você não precisa passar por esse processo sozinho.
                        </h4>
                        <p className="text-pretty text-base leading-[1.6] text-[var(--m-body)]">
                            O grupo da turma será um dos principais canais para acompanhar avisos, compartilhar dúvidas e manter contato com Bruno e com os outros alunos ao longo da Mentoria.
                        </p>
                    </div>
                    <ExternalButton href={MEMBERS_AREA_URL} className="shrink-0">
                        Entrar no Grupo da Turma
                        <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
                    </ExternalButton>
                </div>
            </div>
        </section>
    );
}
