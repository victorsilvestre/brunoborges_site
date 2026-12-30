import { Mail, MessageCircle, MonitorSmartphone } from "lucide-react";
import { container, ExternalButton, SectionHeader, sectionPadding } from "../../components/ui";

const WHATSAPP_URL =
  "https://wa.me/5562982612893?text=" +
  encodeURIComponent(
    "Olá! Realizei a compra da Mentoria Trader de Sucesso, mas tenho algumas dúvidas.",
  );

const topics = [
  {
    icon: Mail,
    title: "Não conseguiu acessar a Área de Membros?",
    body: "Confira se você está tentando entrar com o mesmo e-mail utilizado na compra da Mentoria. O acesso é vinculado a esse endereço. Se o erro persistir, fale com o suporte pelo WhatsApp abaixo.",
  },
  {
    icon: MonitorSmartphone,
    title: "Ficou com alguma dúvida sobre o início da Mentoria?",
    body: "Se você não souber onde encontrar um conteúdo, como entrar no grupo da turma ou qual é o próximo passo, fale com o suporte. A equipe te orienta para que você comece com tudo organizado.",
  },
];

export function SupportCenter() {
  return (
    <section className={`${container} ${sectionPadding}`}>
      <SectionHeader eyebrow="Precisa de Ajuda?" title="Se alguma coisa não funcionar, fale com a gente.">
        A ideia é que você chegue para a primeira aula da Mentoria com tudo
        funcionando e sem dúvidas sobre acesso ou próximos passos.
      </SectionHeader>

      <div className="grid gap-4 lg:grid-cols-2">
        {topics.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex flex-col gap-3 rounded-[28px] bg-[var(--m-subtle)] p-7 sm:p-9">
            <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--m-lime)]">
              <Icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="text-balance text-[23px] font-bold leading-[1.22] tracking-[-0.015em]">{title}</h3>
            <p className="text-pretty text-base leading-[1.62] text-[var(--m-body)]">{body}</p>
          </div>
        ))}
        <div className="flex flex-col gap-x-14 gap-y-6 rounded-[28px] border-2 border-[var(--m-dark)] p-7 sm:p-9 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-[36rem] flex-col gap-2">
            <h3 className="text-[27px] font-bold leading-[1.15] tracking-[-0.02em]">Fale com o Suporte de Alunos</h3>
            <p className="text-pretty text-[17px] leading-[1.6] text-[var(--m-body)]">
              Se tiver qualquer dificuldade com acesso, grupo, conteúdo ou
              materiais, fale com nosso suporte pelo WhatsApp.
            </p>
          </div>
          <ExternalButton href={WHATSAPP_URL} tone="dark" className="shrink-0 px-8">
            <MessageCircle aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--m-lime)]" />
            Chamar o Suporte no WhatsApp
          </ExternalButton>
        </div>
      </div>
    </section>
  );
}
