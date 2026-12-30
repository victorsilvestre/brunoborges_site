import { container, Eyebrow, sectionPadding, textClass, titleClass } from "../../components/ui";

const steps = [
  {
    title: "1. Reserve os horários das aulas na sua agenda",
    tag: "Prioridade",
    description:
      "Bloqueie os horários dos encontros ao vivo e, se não puder participar de algum, já defina quando irá assistir à gravação. Evite deixar o conteúdo acumular.",
  },
  {
    title: "2. Prepare seu ambiente de estudo",
    tag: "Antes da Aula",
    description:
      "Deixe computador, plataforma, caderno, caneta e tudo o que você costuma usar já organizados antes da aula. Quanto menos distrações, melhor será o seu aproveitamento.",
  },
  {
    title: "3. Separe um tempo para revisar e praticar",
    tag: "Rotina de Estudo",
    description:
      "Além das aulas, reserve alguns momentos da semana para rever anotações, reassistir trechos importantes e estudar os exemplos apresentados pelo Bruno.",
  },
  {
    title: "4. Anote suas dúvidas ao longo da semana",
    tag: "Participe",
    description:
      "Não deixe uma dúvida passar. Registre situações do gráfico, conceitos ou decisões que queira entender melhor e leve essas perguntas para os encontros e para o grupo da turma.",
  },
];

export function PreparationChecklist() {
  return (
    <section id="checklist" className={`${container} ${sectionPadding}`}>
      <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[0.85fr_1fr]">
        <div className="flex flex-col gap-6 self-start lg:sticky lg:top-16">
          <Eyebrow>Preparação Inicial</Eyebrow>
          <h2 className={`${titleClass} lg:text-[2.875rem]`}>
            Organize sua rotina para aproveitar melhor a Mentoria Trader de Sucesso.
          </h2>
          <p className={`${textClass} text-[var(--m-body)]`}>
            Antes das aulas começarem, prepare um espaço, uma rotina e alguns
            hábitos simples para estudar com mais atenção e aproveitar melhor
            cada encontro.
          </p>
        </div>

        <ul className="border-t-2 border-[var(--m-dark)]">
          {steps.map((step, i) => (
            <li key={step.title} className="flex items-start gap-5 border-b border-[var(--m-border)] py-7">
              <input
                type="checkbox"
                id={`chk${i + 1}`}
                className="check-box mt-0.5 h-7 w-7 shrink-0 cursor-pointer"
              />
              <div className="flex flex-col items-start gap-3">
                <label htmlFor={`chk${i + 1}`} className="cursor-pointer text-[21px] font-bold leading-[1.3] tracking-[-0.01em]">
                  {step.title}
                </label>
                <p className={`${textClass} text-[var(--m-body)]`}>{step.description}</p>
                <span className="rounded-full bg-[var(--m-subtle)] px-3.5 py-1 text-[15px] font-semibold text-[var(--m-bull)]">
                  {step.tag}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
