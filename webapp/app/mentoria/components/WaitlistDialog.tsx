"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { LeadCaptureForm } from "../../components/LeadCaptureForm";
import { LISTA_ESPERA_ID } from "@/site.config";

const HASH = `#${LISTA_ESPERA_ID}`;

/**
 * Formulário da lista de espera em janela. Abre pelo endereço (#lista-de-espera),
 * então qualquer link funciona como botão, inclusive de fora do site.
 */
export function WaitlistDialog({ title, text, success }: { title: string; text: string; success: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function syncWithHash() {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (window.location.hash === HASH) {
        if (!dialog.open) dialog.showModal();
      } else if (dialog.open) {
        dialog.close();
      }
    }
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  function clearHash() {
    if (window.location.hash === HASH) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lista-de-espera-titulo"
      onClose={clearHash}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[94dvh] w-[min(28rem,92vw)] overflow-y-auto rounded-[24px] bg-white p-0 text-[var(--m-dark)] backdrop:bg-[rgba(15,22,18,0.8)]"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id="lista-de-espera-titulo" className="pt-1.5 text-2xl font-bold leading-[1.2] tracking-[-0.02em]">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => dialogRef.current?.close()}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--m-subtle)] hover:bg-[var(--m-lime)]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <p className="mb-6 text-pretty text-base leading-[1.6] text-[var(--m-body)]">{text}</p>
        <LeadCaptureForm
          source="lista-espera-mentoria"
          redirectTo=""
          buttonLabel="Entrar na lista de espera"
          variant="light"
          successMessage={success}
        />
      </div>
    </dialog>
  );
}
