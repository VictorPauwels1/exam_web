import { createAnnonce } from "@/lib/annonces";
import Card from "@/components/Card";
import Field from "@/components/Field";
import Button from "@/components/Button";

export default function NewAnnoncePage() {
  return (
    <Card title="Publier une annonce">
      <form action={createAnnonce} className="flex max-w-md flex-col gap-4">
        <Field label="Titre" name="title" type="text" required />
        <Field label="Description" name="description" type="text" required />
        <Field label="Prix" name="price" type="number" min={0} required />

        <Button className="self-start">Publier</Button>
      </form>
    </Card>
  );
}
