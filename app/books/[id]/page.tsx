import Link from "next/link";
import { notFound } from "next/navigation";
import AnnonceMeta from "@/components/AnnonceMeta";
import Button from "@/components/Button";
import { deleteAnnonces } from "@/lib/actions";
import { getAnnonces } from "@/lib/annonces";

export const instant = false;

type AnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function AnnoncePage(props: AnnoncePageProps) {
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) {
    notFound();
  }
  const annonce = await getAnnonces(id);
  if (!annonce) {
    notFound();
  }
  return (
    <article>
      <h1 className="text-3xl font-bold">{annonce.title}</h1>
      <p className="mt-6 whitespace-pre-line">{annonce.description}</p>
      <div className="mt-8 flex items-center gap-4">
        <Link
          href={`/annonces/${annonce.id}/edit`}
          className="rounded border border-zinc-900 px-4 py-2 font-semibold hover:bg-zinc-100"
        >
          Modifier
        </Link>
        <form action={deleteAnnonces.bind(null, annonce.id)}>
          <Button type="submit" variant="danger">
            Supprimer
          </Button>
        </form>
      </div>
    </article>
  );
}
