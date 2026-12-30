import type { ReactNode } from "react";

/** Peças visuais comuns às páginas de venda e de compra realizada. */

export const container = "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12";
export const sectionPadding = "py-16 lg:py-24";
export const titleClass =
  "text-balance font-bold leading-[1.08] tracking-[-0.03em] text-[clamp(2rem,3.9vw,3.25rem)]";
export const textClass = "text-pretty text-[17px] leading-[1.65]";

const eyebrowTones = {
  lime: "bg-[var(--m-lime)] text-[var(--m-dark)]",
  dark: "bg-[var(--m-dark)] text-white",
};

export function Eyebrow({ children, tone = "lime" }: { children: ReactNode; tone?: keyof typeof eyebrowTones }) {
  return (
    <p className={`w-fit rounded-full px-4 py-1.5 text-[15px] font-semibold ${eyebrowTones[tone]}`}>{children}</p>
  );
}

/** Título à esquerda e texto de apoio à direita, alinhados pela base. */
export function SectionHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className="mb-10 grid items-end gap-x-16 gap-y-5 lg:mb-14 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={titleClass}>{title}</h2>
      </div>
      <p className={`${textClass} text-[var(--m-body)] lg:text-lg lg:leading-[1.65]`}>{children}</p>
    </div>
  );
}

const buttonTones = {
  lime: "bg-[var(--m-lime)] text-[var(--m-dark)] hover:bg-[var(--m-lime-hover)]",
  dark: "bg-[var(--m-dark)] text-white hover:bg-[#2C3A33]",
};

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
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex min-h-14 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-[17px] font-bold leading-snug transition-colors ${buttonTones[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
