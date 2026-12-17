import Link from "next/link";
import AnnonceMeta from "@/components/AnnonceMeta";
import { getAnnoncess } from "@/lib/annonces";

export const instant = false;

function excerpt(text: string) {
  return text.length > 150 ? `${text.slice(0, 150)}…` : text;
}

export default async function HomePage() {
  const annonces = await getAnnoncess();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Mes annonces</h1>
        <Link
          href="/annonces/new"
          className="rounded bg-zinc-900 px-4 py-2 font-semibold text-white hover:bg-zinc-700"
        >
          Ajouter un annonce
        </Link>
      </div>
      {annonces.length === 0 && (
        <p className="mt-6 text-zinc-600">Aucun annonce pour l&apos;instant.</p>
      )}
      <ul className="mt-6 flex flex-col gap-4">
        {annonces.map((annonce) => (
          <li key={annonce.id}>
            <article className="rounded-lg border border-zinc-200 bg-white p-4">
              <h2 className="text-xl font-semibold">
                <Link
                  href={`/annonces/${annonce.id}`}
                  className="hover:underline"
                >
                  {annonce.title}
                </Link>
              </h2>
              <p className="mt-2">{excerpt(annonce.description)}</p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
