"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Star } from "lucide-react";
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

// No celular cada fileira rola para o lado; a partir de md vira grade.
const rowClass =
  "snap-row -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3";
const itemClass = "w-[82%] shrink-0 snap-start sm:w-[46%] md:w-auto";

function VideoCard({ id, photo, name, group, duration, quote }: (typeof videos)[number]) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={`${itemClass} flex flex-col overflow-hidden rounded-[24px] bg-white`}>
      {playing ? (
        <div className="flex h-[280px] items-center bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1`}
            title={`Depoimento em vídeo: ${name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir ao depoimento: ${name}, ${duration}`}
          className="group relative block h-[280px] w-full cursor-pointer"
        >
          <Image
            src={`/images/mentoria/depoimentos/${photo}.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 82vw"
            className="object-cover object-[50%_40%]"
          />
          <span className="absolute -bottom-6 right-5 flex h-12 items-center gap-2 rounded-full bg-[var(--m-lime)] px-5 text-base font-bold transition-colors group-hover:bg-[var(--m-lime-hover)]">
            <Play aria-hidden="true" className="h-4 w-4 fill-current" />
            {duration}
          </span>
        </button>
      )}
      <div className="flex flex-1 flex-col gap-3.5 p-6 pt-8">
        <figcaption>
          <span className="block text-xl font-bold tracking-[-0.01em]">{name}</span>
          <span className="text-[15px] text-[var(--m-caption)]">{group}</span>
        </figcaption>
        <blockquote className="text-pretty text-base leading-[1.58] text-[var(--m-body)]">&quot;{quote}&quot;</blockquote>
        <p className="mt-auto text-[15px] font-bold text-[var(--m-bull)]">Depoimento Verificado</p>
      </div>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="bg-[var(--m-subtle)]">
      <div className={`${container} ${sectionPadding}`}>
        <SectionHeader eyebrow="#EuSouTDS" title="Quem passou pela Mentoria conta o que mudou na prática.">
          Veja os relatos de alunos que desenvolveram mais clareza na leitura do
          mercado, mais autonomia para interpretar o gráfico e mais critério nas
          suas operações.
        </SectionHeader>

        <h3 className="mb-5 text-xl font-bold">Alunos TDS</h3>
        <div className="flex flex-col gap-4">
          <div className={rowClass}>
            {videos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))}
          </div>

          <div className={rowClass}>
            {written.map(({ author, role, text }) => (
              <figure key={author} className={`${itemClass} flex flex-col gap-4 rounded-[24px] bg-[var(--m-dark)] p-7 text-white`}>
                <div className="flex gap-1" role="img" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} aria-hidden="true" className="h-[18px] w-[18px] fill-[var(--m-lime)] text-[var(--m-lime)]" />
                  ))}
                </div>
                <blockquote className="text-pretty text-[17px] leading-[1.55]">&quot;{text}&quot;</blockquote>
                <figcaption className="mt-auto pt-1 text-[15px] text-[var(--m-on-dark)]">
                  <span className="block text-lg font-bold text-white">{author}</span>
                  {role}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className={rowClass}>
            {results.map(({ src, position }) => (
              <figure key={src} className={`${itemClass} rounded-[24px] bg-white p-3`}>
                <div className="relative h-44 overflow-hidden rounded-[16px]">
                  <Image
                    src={src}
                    alt="Print de resultado de aluno TDS"
                    fill
                    sizes="(min-width: 1024px) 380px, 82vw"
                    className="object-cover"
                    style={{ objectPosition: position }}
                  />
                </div>
                <figcaption className="flex justify-between gap-3 px-3 pb-1.5 pt-4 text-[15px] text-[var(--m-caption)]">
                  Print de Resultado
                  <span className="font-bold text-[var(--m-bull)]">Aluno TDS</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
