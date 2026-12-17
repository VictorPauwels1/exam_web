import Link from "next/link";
import { getAnnonce, deleteAnnonce } from "@/lib/annonces";
import Card from "@/components/Card";
import Button from "@/components/Button";

export const dynamic = "force-dynamic";

type AnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function AnnoncePage(props: AnnoncePageProps) {
  const { id } = await props.params;
  const annonce = await getAnnonce(id);

  if (!annonce) {
    return (
      <Card title="Annonce introuvable">
        <p className="text-slate-500">Cette annonce n'existe pas.</p>
      </Card>
    );
  }

  return (
    <Card title={`${annonce.title}`}>
      <dl className="grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-3 text-sm">
        <dt className="text-slate-500">Description</dt>
        <dd className="text-slate-900">{annonce.description}</dd>
        <dt className="text-slate-500">Prix</dt>
        <dd className="text-slate-900">{annonce.price}</dd>
        <dt className="text-slate-500">Heure</dt>
        <dd className="text-slate-900">{annonce.time}</dd>
      </dl>

      <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
        <Link
          href={`/listing/[id]/edit/${annonce.id}`}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Modifier l'annonce
        </Link>
        <form action={deleteAnnonce.bind(null, annonce.id)}>
          <Button variant="danger">Supprimer l'annonce</Button>
        </form>
        <Link
          href="/"
          className="ml-auto text-sm text-slate-600 hover:text-slate-900"
        >
          Retour aux annonces
        </Link>
      </div>
    </Card>
  );
}
