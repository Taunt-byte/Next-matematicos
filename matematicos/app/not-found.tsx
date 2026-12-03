import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="text-4xl font-bold">Página não encontrada</h1>
      <p className="mt-4 text-suave">Esse endereço não existe ou o tópico mudou de lugar.</p>
      <Link href="/" className="mt-6 inline-block text-caneta underline underline-offset-4">
        Voltar para a lista de tópicos
      </Link>
    </div>
  );
}
