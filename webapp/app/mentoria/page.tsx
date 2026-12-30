import { MentoriaView } from "./components/MentoriaView";
import { MENTORIA } from "@/site.config";

export default function MentoriaPage() {
    return <MentoriaView status={MENTORIA.inscricoes} />;
}
