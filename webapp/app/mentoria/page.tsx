import { MentoriaView } from "./components/MentoriaView";
import { INSCRICOES_STATUS } from "./config";

export default function MentoriaPage() {
    return <MentoriaView status={INSCRICOES_STATUS} />;
}
