import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          Annonces
        </Link>
        <ul className="flex gap-6 text-sm text-slate-600">
          <li>
            <Link href="/listing/new" className="hover:text-slate-900">
              Publier une annonce
            </Link>
          </li>
          <li>
            <Link href="/" className="hover:text-slate-900">
              Annonces{" "}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
