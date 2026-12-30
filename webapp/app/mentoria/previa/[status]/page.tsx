import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MentoriaView } from "../../components/MentoriaView";
import { INSCRICOES_STATUS_OPCOES, type InscricoesStatus } from "../../config";

/** Mostra a página da mentoria em cada situação, para conferência. No site real responde 404. */
const LIBERADA = process.env.VERCEL_ENV !== "production";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function PreviaPage({ params }: { params: Promise<{ status: string }> }) {
    const { status } = await params;
    if (!LIBERADA || !INSCRICOES_STATUS_OPCOES.includes(status as InscricoesStatus)) notFound();
    return <MentoriaView status={status as InscricoesStatus} />;
}
