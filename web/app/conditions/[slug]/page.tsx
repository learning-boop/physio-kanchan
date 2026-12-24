import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { conditions } from "@/lib/conditions";
import { bookingHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => conditions.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = conditions.find((x) => x.slug === slug);
  return c ? { title: `Physiotherapy for ${c.name}`, description: c.intro } : {};
}

export default async function ConditionPage({ params }: Props) {
  const { slug } = await params;
  const c = conditions.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <article className="mx-auto max-w-[1448px] px-gut pb-10 pt-6">
      <Link href="/#conditions" className="inline-block py-3 font-medium underline underline-offset-4">All conditions</Link>
      <div className="mt-6 grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h1 className="text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.03] tracking-[-0.015em]">{c.name}</h1>
          <p className="mt-6 max-w-[34em] text-lg">{c.intro}</p>
          <ButtonLink href={bookingHref} arrow magnetic className="mt-8">Book an Appointment</ButtonLink>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-mint">
          <Image src={c.image} alt={c.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 50vw, 100vw" style={{ objectPosition: c.focus }} className="object-cover" />
        </div>
      </div>
      <div className="mt-20 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {[["You may notice", c.looksLike], ["Care may include", c.care]].map(([title, items]) => (
          <section key={title as string}>
            <h2 className="text-[clamp(1.8rem,3vw,2.6rem)]">{title}</h2>
            <ul className="mt-5">{(items as string[]).map((x) => <li key={x} className="border-t border-line py-4 text-lg">{x}</li>)}</ul>
          </section>
        ))}
      </div>
      <p className="mt-12 max-w-[44em] text-soft">This is general information, not a diagnosis. If you have severe pain, sudden weakness, numbness around the groin, or trouble controlling your bladder or bowels, get urgent medical care.</p>
    </article>
  );
}
