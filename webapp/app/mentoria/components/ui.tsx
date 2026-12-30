import type { ReactNode } from "react";

/** Peças visuais comuns às páginas de venda e de compra realizada. */

export const container = "mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10";
export const sectionPadding = "py-14 lg:py-20";
export const titleClass =
  "text-balance font-bold leading-[1.12] tracking-[-0.028em] text-[clamp(1.75rem,3.1vw,2.5rem)]";
export const subtitleClass =
  "text-balance font-bold leading-[1.18] tracking-[-0.02em] text-[clamp(1.375rem,2.1vw,1.75rem)]";
export const textClass = "text-pretty text-base leading-[1.65] lg:text-[17px]";

const eyebrowTones = {
  lime: "bg-[var(--m-lime)] text-[var(--m-dark)]",
  dark: "bg-[var(--m-dark)] text-white",
};

export function Eyebrow({ children, tone = "lime" }: { children: ReactNode; tone?: keyof typeof eyebrowTones }) {
  return (
    <p className={`w-fit rounded-full px-3.5 py-1 text-sm font-semibold ${eyebrowTones[tone]}`}>{children}</p>
  );
}

/** Título à esquerda e texto de apoio à direita, alinhados pela base. */
export function SectionHeader({ eyebrow, title, children }: { eyebrow?: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className="mb-9 grid items-end gap-x-16 gap-y-4 lg:mb-11 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className={titleClass}>{title}</h2>
      </div>
      <p className={`${textClass} text-[var(--m-body)]`}>{children}</p>
    </div>
  );
}

const buttonBase =
  "flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-center text-base font-bold leading-snug transition-colors";
const buttonTones = {
  lime: "bg-[var(--m-lime)] text-[var(--m-dark)] hover:bg-[var(--m-lime-hover)]",
  dark: "bg-[var(--m-dark)] text-white hover:bg-[#2C3A33]",
};

export const buttonClass = (tone: keyof typeof buttonTones = "lime") => `${buttonBase} ${buttonTones[tone]}`;

/** Link externo com cara de botão. */
export function ExternalButton({
  href,
  children,
  tone = "lime",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof buttonTones;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${buttonClass(tone)} ${className}`}>
      {children}
    </a>
  );
}
