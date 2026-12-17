import AnnonceForm from "@/components/AnnonceForm";
import { createAnnonces } from "@/lib/actions";

export default function NewAnnoncePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Ajouter un livre</h1>
      <AnnonceForm action={createAnnonces} submitLabel="Ajouter" />
    </>
  );
}
