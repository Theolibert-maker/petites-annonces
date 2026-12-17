import { notFound } from "next/navigation";
import AnnonceForm from "@/components/AnnonceForm";
import { updateAnnonces } from "@/lib/actions";
import { getAnnonces } from "@/lib/annonces";

export const instant = false;

type EditAnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditAnnoncePage(props: EditAnnoncePageProps) {
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) {
    notFound();
  }
  const annonce = await getAnnonces(id);
  if (!annonce) {
    notFound();
  }
  return (
    <>
      <h1 className="text-3xl font-bold">Modifier « {annonce.title} »</h1>
      <AnnonceForm
        action={updateAnnonces.bind(null, annonce.id)}
        submitLabel="Enregistrer"
        annonce={annonce}
      />
    </>
  );
}
