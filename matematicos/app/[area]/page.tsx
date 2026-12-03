import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { areas, getArea, topicosDaArea } from "@/content";
import ListaTopicos from "../components/ListaTopicos";

export function generateStaticParams() {
  return areas.map((a) => ({ area: a.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { area: string } }): Metadata {
  const area = getArea(params.area);
  return { title: area?.nome, description: area?.descricao };
}

export default function PaginaArea({ params }: { params: { area: string } }) {
  const area = getArea(params.area);
  if (!area) notFound();
  const lista = topicosDaArea(area.slug);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-4xl font-bold">{area.nome}</h1>
      <p className="mt-3 max-w-texto text-lg text-suave">{area.descricao}</p>
      <div className="mt-10">
        {lista.length > 0 ? (
          <ListaTopicos topicos={lista} />
        ) : (
          <p className="text-suave">Ainda não há tópicos nesta área.</p>
        )}
      </div>
    </div>
  );
}
