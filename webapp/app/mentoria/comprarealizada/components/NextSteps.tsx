import { MonitorCog, PlayCircle, Users } from "lucide-react";
import { container, ExternalButton, sectionPadding, textClass, titleClass } from "../../components/ui";
import { MEMBERS_AREA_URL } from "../config";

const steps = [
  {
    num: "Passo 01",
    icon: PlayCircle,
    badge: "Tudo Acontece Aqui",
    title: "Acesse a Área de Membros",
    body: "Seu acesso à Mentoria já está liberado. Clique no botão abaixo para entrar diretamente na Área de Membros e acessar as aulas, materiais e conteúdos de preparação.",
    button: "Acessar Área de Membros",
    note: "Link de acesso também liberado no seu e-mail",
    highlight: true,
  },
  {
    num: "Passo 02",
    icon: Users,
    badge: null,
    title: "Entre no Grupo da Turma",
    body: "O acesso ao grupo está disponível nas primeiras aulas da área de membros. É por lá que você acompanha os principais avisos, interage com Bruno e troca experiências com os outros alunos da turma.",
    button: "Ver como entrar no grupo",
    note: "Acesso exclusivo para alunos da Mentoria",
    highlight: false,
  },
  {
    num: "Passo 03",
    icon: MonitorCog,
    badge: null,
    title: "Prepare o Profit",
    body: "O Profit da Nelogica será utilizado durante as aulas para acompanhar as análises e estudos de mercado. No primeiro módulo, você encontra a Tela Operacional utilizada pelo Bruno para configurar sua plataforma.",
    button: "Baixar Tela Operacional",
    note: "Disponível no Módulo 1",
    highlight: false,
  },
];

export function NextSteps() {
  return (
    <section id="passos" className={`${container} ${sectionPadding}`}>
      <div className="mb-8 flex flex-col gap-3 lg:mb-10 lg:items-center lg:text-center">
        <h2 className={`${titleClass} lg:max-w-[44rem]`}>
          3 passos simples para deixar tudo pronto antes da primeira aula.
        </h2>
        <p className={`${textClass} max-w-[40rem] text-[var(--m-body)]`}>
          Reserve alguns minutos para concluir essas etapas antes do início da
          Mentoria. Assim, você já chega preparado.
        </p>
      </div>

      <ol className="grid gap-3 lg:grid-cols-3">
        {steps.map(({ num, icon: Icon, badge, title, body, button, note, highlight }) => (
          <li
            key={num}
            className={`flex flex-col gap-2.5 rounded-[24px] p-6 sm:p-7 ${
              highlight ? "on-dark bg-[var(--m-dark)] text-white" : "bg-[var(--m-subtle)]"
            }`}
          >
            <div className="flex min-h-8 flex-wrap items-center justify-between gap-3">
              <span className={`flex items-center gap-2.5 text-[15px] font-bold ${highlight ? "text-[var(--m-lime)]" : ""}`}>
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
                {num}
              </span>
              {badge && (
                <span className="rounded-full bg-[var(--m-lime)] px-3 py-0.5 text-[13px] font-semibold text-[var(--m-dark)]">
                  {badge}
                </span>
              )}
            </div>
            <h3 className="text-balance text-xl font-bold leading-[1.28] tracking-[-0.012em]">{title}</h3>
            <p className={`text-pretty text-base leading-[1.62] ${highlight ? "text-[var(--m-on-dark)]" : "text-[var(--m-body)]"}`}>
              {body}
            </p>
            <div className="mt-auto flex flex-col gap-2 pt-3">
              <ExternalButton href={MEMBERS_AREA_URL} tone={highlight ? "lime" : "dark"}>
                {button}
              </ExternalButton>
              <p className={`text-balance text-center text-sm ${highlight ? "text-[var(--m-on-dark)]" : "text-[var(--m-caption)]"}`}>{note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
