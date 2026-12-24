import Link from "next/link";
import { conditions } from "@/lib/conditions";
import { nav } from "@/lib/site";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="px-gut pb-8 pt-20">
      <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-x-16 gap-y-10">
        <div className="max-w-xs"><Logo /><p className="mt-4 text-soft">Personalised physiotherapy care for pain, injury and movement problems.</p></div>
        <nav aria-label="Conditions"><ul className="grid gap-x-10 sm:grid-cols-2">{conditions.map((c) => <li key={c.slug}><Link href={`/conditions/${c.slug}`} className="block py-2 hover:underline">{c.name}</Link></li>)}</ul></nav>
        <nav aria-label="Footer"><ul>{nav.slice(1).map((n) => <li key={n.href}><Link href={n.href} className="block py-2 hover:underline">{n.label}</Link></li>)}</ul></nav>
      </div>
      <p className="mx-auto mt-12 max-w-[1320px] border-t border-line pt-6 text-soft">© 2026 Physio-Kanchan. Photos are illustrative and do not show our staff or patients.</p>
    </footer>
  );
}
