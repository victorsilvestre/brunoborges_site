"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Star, X } from "lucide-react";
import { container, SectionHeader, sectionPadding } from "./ui";

const videos = [
  {
    id: "hvmZDCqkotY",
    photo: "matilde",
    name: "Aluna Matilde",
    group: "Turma Janeiro/2026",
    duration: "2:46",
    quote: "A mentoria dele é excelente. Ele pega desde o início, dá o passo a passo e deixa você tirar suas dúvidas. Eu recomendo para quem é iniciante, para quem já tem anos de mercado e para quem quer se aperfeiçoar.",
  },
  {
    id: "kPckW_74nY0",
    photo: "henrique",
    name: "Aluno Henrique",
    group: "Turma Janeiro/2026",
    duration: "0:54",
    quote: "É uma mentoria que entrega mais do que fala. Ele dá todo o suporte (...) e funciona! É um operacional que funciona, que vai depender mais de você do que do próprio Bruno, porque ele promete e entrega.",
  },
  {
    id: "1bgF_5Qy6Sk",
    photo: "rafael",
    name: "Aluno Rafael Brito",
    group: "Turma Agosto/2025",
    duration: "3:04",
    quote: "Se vocês buscam uma mentoria completa de price action para entender o porquê de o preço subir ou descer, é essa. O Bruno é fora da curva, ele destrinchou o gráfico para nós.",
  },
  {
    id: "9Vz0XCJg58E",
    photo: "lucia",
    name: "Aluna Lúcia",
    group: "Turma Junho/2025",
    duration: "0:24",
    quote: "O Bruno é um professor focado em ensinar, paciente. O método dele de ensino facilitou muito a minha visão de mercado.",
  },
  {
    id: "KhQLCHWiX6w",
    photo: "kleber",
    name: "Aluno Kleber",
    group: "Turma Abril/2025",
    duration: "1:36",
    quote: "O Bruno traz um olhar simples, dinâmico e eficiente sobre como o mercado funciona. (...) O simples feito com maestria se torna fácil, o fácil se torna replicável e essa repetibilidade traz resultados positivos. Esse é o segredo da mentoria.",
  },
  {
    id: "3ScLSdZBO6Q",
    photo: "carlos",
    name: "Aluno Carlos Lobo",
    group: "Turma Janeiro/2025",
    duration: "5:45",
    quote: "Eu posso dizer que a minha chave virou. (...) Eu indico de olhos fechados, foi a melhor mentoria que eu já fiz justamente por causa da didática do Bruno, que insiste em explicar o que todo mundo tem dificuldade.",
  },
];

const written = [
  {
    author: "Debora Malta",
    role: "Aluna TDS",
    text: "Aula fantástica, com explicação focada nos detalhes e nas nossas dúvidas. Uma sensação libertadora de que é tudo muito simples se tiver disciplina e focar no SIMPLES sem inventar moda.",
  },
  {
    author: "Bino",
    role: "Aluno TDS",
    text: "Meus mais sinceros agradecimentos, por toda a dedicação e paciência para nos repassar toda a riqueza de conhecimentos e aprendizado. Bruno e Fernanda são diferenciados, realmente desejam o progresso de todos os alunos.",
  },
  {
    author: "Paulo Pires",
    role: "Aluno TDS",
    text: "Parabéns, como sempre aula top demais, dinheiro mais bem investido em mentoria que já fiz nos meus quase 6 anos de mercado. Parabéns a toda equipe e principalmente ao nosso mentor Bruno.",
  },
];

const results = [
  { src: "/images/mentoria/result-2.jpg", position: "60% 80%" },
  { src: "/images/mentoria/result-5.jpg", position: "55% 80%" },
  { src: "/images/mentoria/result-6.jpg", position: "50% 95%" },
];

type Video = (typeof videos)[number];
type Item =
  | { kind: "video"; data: Video }
  | { kind: "written"; data: (typeof written)[number] }
  | { kind: "result"; data: (typeof results)[number] };

const video = (data: Video): Item => ({ kind: "video", data });
const text = (data: (typeof written)[number]): Item => ({ kind: "written", data });
const print = (data: (typeof results)[number]): Item => ({ kind: "result", data });

/** Cada página tem três vídeos e uma linha com prints e textos. */
const pages: Item[][] = [
  [...videos.slice(0, 3).map(video), print(results[0]), text(written[0]), text(written[1])],
  [...videos.slice(3, 6).map(video), print(results[1]), text(written[2]), print(results[2])],
];

const cardClass = "w-[84%] shrink-0 snap-start rounded-[20px] p-5 sm:w-[24rem] lg:w-auto";

function VideoCard({ data, onPlay }: { data: Video; onPlay: (video: Video) => void }) {
  return (
    <>
      <button
        type="button"
        onClick={() => onPlay(data)}
        aria-label={`Assistir ao depoimento: ${data.name}, ${data.duration}`}
        className="group flex w-full cursor-pointer items-center gap-4 text-left"
      >
        <span className="relative block h-[92px] w-[84px] shrink-0 overflow-hidden rounded-[14px]">
          <Image
            src={`/images/mentoria/depoimentos/${data.photo}.webp`}
            alt=""
            fill
            sizes="100px"
            className="object-cover"
          />
        </span>
        <span className="flex flex-col items-start gap-2">
          <span>
            <span className="block text-lg font-bold leading-tight tracking-[-0.01em]">{data.name}</span>
            <span className="text-sm text-[var(--m-caption)]">{data.group}</span>
          </span>
          <span className="flex items-center gap-2 rounded-full bg-[var(--m-lime)] px-3.5 py-1 text-sm font-bold transition-colors group-hover:bg-[var(--m-lime-hover)]">
            <Play aria-hidden="true" className="h-3 w-3 fill-current" />
            {data.duration}
          </span>
        </span>
      </button>
      <blockquote className="mt-4 text-pretty text-[15px] leading-[1.55] text-[var(--m-body)]">
        &quot;{data.quote}&quot;
      </blockquote>
      <p className="mt-auto pt-3 text-sm font-semibold text-[var(--m-bull)]">Depoimento Verificado</p>
    </>
  );
}

function WrittenCard({ author, role, text }: (typeof written)[number]) {
  return (
    <>
      <div className="flex gap-0.5" role="img" aria-label="5 de 5 estrelas">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden="true" className="h-4 w-4 fill-[var(--m-lime)] text-[var(--m-lime)]" />
        ))}
      </div>
      <blockquote className="mt-3 text-pretty text-[15px] leading-[1.55]">&quot;{text}&quot;</blockquote>
      <p className="mt-auto pt-3 text-sm text-[var(--m-on-dark)]">
        <strong className="font-bold text-white">{author}</strong> • {role}
      </p>
    </>
  );
}

function ResultCard({ src, position }: (typeof results)[number]) {
  return (
    <>
      <div className="relative min-h-36 flex-1 overflow-hidden rounded-[12px]">
        <Image
          src={src}
          alt="Print de resultado de aluno TDS"
          fill
          sizes="(min-width: 1024px) 340px, 84vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <p className="mt-3 flex justify-between gap-3 text-sm text-[var(--m-caption)]">
        Print de Resultado
        <span className="font-semibold text-[var(--m-bull)]">Aluno TDS</span>
      </p>
    </>
  );
}

export function Testimonials() {
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState<Video | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function play(item: Video) {
    setPlaying(item);
    dialogRef.current?.showModal();
  }

  const arrowClass =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-[var(--m-lime)]";

  return (
    <section className="bg-[var(--m-subtle)]">
      <div className={`${container} ${sectionPadding}`}>
        <SectionHeader eyebrow="#EuSouTDS" title="Quem passou pela Mentoria conta o que mudou na prática.">
          Veja os relatos de alunos que desenvolveram mais clareza na leitura do
          mercado, mais autonomia para interpretar o gráfico e mais critério nas
          suas operações.
        </SectionHeader>

        <div className="mb-4 flex min-h-11 items-center justify-between">
          <h3 className="text-lg font-bold">Alunos TDS</h3>
          <div className="hidden items-center gap-4 lg:flex">
            <span className="text-sm font-semibold tabular-nums text-[var(--m-caption)]" aria-live="polite">
              {page + 1}/{pages.length}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Página anterior"
                className={arrowClass}
                onClick={() => setPage((page - 1 + pages.length) % pages.length)}
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Próxima página"
                className={arrowClass}
                onClick={() => setPage((page + 1) % pages.length)}
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Até lg é uma fileira só, que passa para o lado. No computador, uma página por vez. */}
        <div className="snap-row -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:auto-rows-auto lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {pages.map((items, pageIndex) =>
            items.map((item, i) => (
              <article
                key={`${pageIndex}-${i}`}
                className={`${cardClass} flex flex-col ${item.kind === "written" ? "bg-[var(--m-dark)] text-white" : "bg-white"} ${
                  pageIndex === page ? "" : "lg:hidden"
                } ${item.kind === "video" ? "lg:min-h-[19.25rem]" : "lg:min-h-[14rem]"}`}
              >
                {item.kind === "video" && <VideoCard data={item.data} onPlay={play} />}
                {item.kind === "written" && <WrittenCard {...item.data} />}
                {item.kind === "result" && <ResultCard {...item.data} />}
              </article>
            )),
          )}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={playing ? `Depoimento em vídeo: ${playing.name}` : undefined}
        onClose={() => setPlaying(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="on-dark m-auto w-[min(56rem,94vw)] bg-transparent p-0 text-white backdrop:bg-[rgba(15,22,18,0.86)]"
      >
        {playing && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-base font-bold">
                {playing.name} <span className="font-normal text-[var(--m-on-dark)]">{playing.group}</span>
              </p>
              <button
                type="button"
                aria-label="Fechar vídeo"
                onClick={() => dialogRef.current?.close()}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[var(--m-dark)] hover:bg-[var(--m-lime)]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <iframe
              src={`https://www.youtube.com/embed/${playing.id}?autoplay=1`}
              title={`Depoimento em vídeo: ${playing.name}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="aspect-video w-full rounded-[16px] bg-black"
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
