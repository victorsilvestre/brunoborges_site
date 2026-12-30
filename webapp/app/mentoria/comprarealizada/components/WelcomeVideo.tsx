"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Play } from "lucide-react";
import { container, Eyebrow, sectionPadding, textClass } from "../../components/ui";

const topics = ["Boas-vindas à nova turma", "A trajetória do Bruno no mercado", "O que esperar da Mentoria TDS"];

export function WelcomeVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-[var(--m-subtle)]">
      <div className={`${container} ${sectionPadding} grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr]`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[var(--m-dark)] sm:aspect-video">
          {playing ? (
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/ZzGee37vf-s?autoplay=1"
              title="Mensagem do Mentor: Instruções Iniciais"
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group relative h-full w-full cursor-pointer"
              aria-label="Assistir vídeo de boas-vindas"
            >
              <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[56%] bg-[var(--m-lime)]" />
              <Image
                src="/images/mentoria/bruno-boas-vindas.webp"
                alt="Bruno Borges dando as boas-vindas aos novos alunos da mentoria"
                width={675}
                height={1400}
                sizes="(min-width: 1024px) 340px, 50vw"
                className="absolute right-[7%] top-[7%] w-[42%]"
              />
              <span className="absolute left-[7%] top-1/2 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--m-lime)] text-[var(--m-dark)] transition-transform group-hover:scale-105 sm:h-24 sm:w-24">
                <Play aria-hidden="true" className="ml-1 h-9 w-9 fill-current" />
              </span>
              <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[16px] bg-white px-4 py-3 text-left text-[15px] font-bold sm:inset-x-5 sm:bottom-5 sm:px-5">
                Boas-vindas à Mentoria TDS
                <span className="tabular-nums">21:38</span>
              </span>
            </button>
          )}
        </div>

        <div className="flex flex-col items-start gap-5">
          <Eyebrow>Uma mensagem do Bruno Borges</Eyebrow>
          <h3 className="text-balance text-[clamp(1.75rem,3.1vw,2.625rem)] font-bold leading-[1.1] tracking-[-0.03em]">
            Conheça um pouco mais sobre o Bruno e a Mentoria TDS
          </h3>
          <p className={`${textClass} text-[var(--m-body)]`}>
            Neste vídeo, Bruno dá as boas-vindas à nova turma, conta um pouco da
            trajetória que o trouxe até aqui e compartilha o que você pode
            esperar da Mentoria e do Método TDS.
          </p>
          <ul className="flex flex-col gap-3 text-[17px] font-semibold">
            {topics.map((topic) => (
              <li key={topic} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--m-lime)]">
                  <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
                </span>
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
