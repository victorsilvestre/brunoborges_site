import type { InscricoesStatus } from "@/site.config";
import { STATUS_CONTENT } from "./statusContent";

const looks: Record<InscricoesStatus, string> = {
  aberta: "bg-[var(--m-lime)] text-[var(--m-dark)]",
  "proxima-turma": "bg-[var(--m-dark)] text-[var(--m-lime)]",
  encerrada: "bg-[var(--m-bear)] text-white",
};

export function StatusBadge({ status }: { status: InscricoesStatus }) {
  return (
    <span className={`rounded-full px-3.5 py-1 text-sm font-semibold ${looks[status]}`}>
      {STATUS_CONTENT[status].badge}
    </span>
  );
}
