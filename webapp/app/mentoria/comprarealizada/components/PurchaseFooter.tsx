import { container } from "../../components/ui";
import { MEMBERS_AREA_URL } from "../config";

const linkClass = "flex min-h-11 items-center font-semibold text-[var(--m-dark)] hover:underline underline-offset-4";

export function PurchaseFooter() {
    return (
        <footer className="border-t border-[var(--m-border)] text-[15px] text-[var(--m-caption)]">
            <div className={`${container} flex flex-col items-center justify-between gap-3 py-8 md:flex-row`}>
                <p>© Trader Bruno Borges - Direitos Reservados</p>
                <div className="flex items-center gap-4">
                    <a href={MEMBERS_AREA_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        Área de Membros
                    </a>
                    <span aria-hidden="true">•</span>
                    <a href="https://wa.me/5562982612893" target="_blank" rel="noopener noreferrer" className={linkClass}>
                        Suporte WhatsApp
                    </a>
                </div>
            </div>
        </footer>
    );
}
