import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./mentoria.css";

const figtree = Figtree({
  variable: "--font-mentoria",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bruno Borges | Mentoria TDS",
  description: "Mentoria Trader de Sucesso — aprenda a ler o mercado com Price Action.",
};

export default function MentoriaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className={`${figtree.variable} mentoria-page`}>{children}</div>;
}
