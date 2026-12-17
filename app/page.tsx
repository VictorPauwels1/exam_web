import Link from "next/link";
import { getAnnonces } from "@/lib/annonces";
import Card from "@/components/Card";

export const dynamic = "force-dynamic";

export default async function AnnoncesPage() {
  const annonces = await getAnnonces();

  return (
    <Card title="Toutes les annonces">
      <Link
        href="/listing/new"
        className="mb-6 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Publier une annonce
      </Link>
      {annonces.length === 0 ? (
        <p className="text-slate-500">Aucune annonce pour l'instant.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-3 py-2 font-medium">Titre</th>
                <th className="px-3 py-2 font-medium">description</th>
                <th className="px-3 py-2 font-medium">Prix</th>
                <th className="px-3 py-2 font-medium">date et Heure</th>
                <th className="px-3 py-2 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {annonces.map((annonce) => (
                <tr key={annonce.id} className="hover:bg-slate-50">
                  <td className="px-3 py-2 font-medium text-slate-900">
                    {annonce.title}
                  </td>
                  <td className="px-3 py-2">{annonce.description}</td>
                  <td className="px-3 py-2">{annonce.price}</td>
                  <td className="px-3 py-2">{annonce.time}</td>
                  <td className="px-3 py-2">
                    <Link
                      href={`/${annonce.id}`}
                      className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                    >
                      Modifier
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
