import { getAnnonce, editAnnonce } from "@/lib/annonces";
import Card from "@/components/Card";
import Field from "@/components/Field";
import Button from "@/components/Button";

export const dynamic = "force-dynamic";

type EditAnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditAnnoncePage(props: EditAnnoncePageProps) {
  const { id } = await props.params;
  const annonce = await getAnnonce(id);

  if (!annonce) {
    return (
      <Card title="Annonce introuvable">
        <p className="text-slate-500">Cette Annonce n'existe pas.</p>
      </Card>
    );
  }

  return (
    <Card title={`Modifier l'annonce' ${annonce.title}`}>
      <form action={editAnnonce} className="flex max-w-md flex-col gap-4">
        <input type="hidden" name="id" value={annonce.id} />
        <Field
          label="Titre"
          name="title"
          type="text"
          defaultValue={annonce.title}
          required
        />
        <Field
          label="Description"
          name="description"
          type="text"
          defaultValue={annonce.description}
          required
        />
        <Field
          label="Prix"
          name="price"
          type="number"
          defaultValue={annonce.price}
          min={0}
          required
        />
        <Field
          label="Heure"
          name="time"
          type="time"
          defaultValue={annonce.time}
          required
        />
        <Button className="self-start">Enregistrer</Button>
      </form>
    </Card>
  );
}
