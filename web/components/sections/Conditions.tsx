import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/ButtonLink";
import { conditions } from "@/lib/conditions";
import { trust } from "@/lib/site";

export function Conditions() {
  return (
    <section id="conditions" className="relative z-10 bg-paper pb-24 pt-20 lg:pb-32 cinema:-mt-[8svh] cinema:pt-10">
      {/* The movement line leaves the hero and becomes this section's edge */}
      <svg viewBox="0 0 1400 120" preserveAspectRatio="none" fill="none" aria-hidden="true" className="absolute inset-x-0 bottom-full hidden h-[clamp(60px,8vw,120px)] w-full translate-y-px text-paper cinema:block">
        <path fill="currentColor" d="M0 84C210 10 400 0 640 46S1080 116 1400 26V120H0Z" />
        <path d="M0 84C210 10 400 0 640 46S1080 116 1400 26" className="stroke-mint-deep" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mx-auto max-w-[1448px] px-gut">
        <ul className="mb-14 hidden justify-between gap-x-4 text-[0.9375rem] font-semibold leading-tight reel:flex sm:justify-start sm:gap-x-10 sm:text-base">
          {trust.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <h2 className="title max-w-[17em]">What Pain or Movement Problem Can We Help You With?</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-5">
          {conditions.map((c, i) => (
            <li key={c.slug} className={i < 2 ? "lg:col-span-3" : i < 5 ? "lg:col-span-2" : "sm:col-span-1 lg:col-span-6"}>
              <Link href={`/conditions/${c.slug}`} className={`group relative flex h-full overflow-hidden rounded-card bg-mint ${i === 5 ? "flex-col lg:flex-row-reverse lg:items-center" : "flex-col"}`}>
                <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/10]" : i < 5 ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[21/9] lg:w-[58%]"}`}>
                  <Image src={c.image} alt={c.alt} fill sizes={i < 2 || i === 5 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"} style={{ objectPosition: c.focus }} className="object-cover transition-transform duration-[900ms] ease-soft group-hover:scale-[1.045]" />
                </div>
                <div className={`flex flex-1 items-start justify-between gap-5 p-6 transition-colors duration-500 group-hover:bg-mint-deep lg:p-7 ${i === 5 ? "lg:self-stretch lg:items-end lg:p-10" : ""}`}>
                  <span>
                    <span className="block font-display text-[clamp(1.6rem,2.1vw,2.1rem)] leading-tight">{c.name}</span>
                    <span className="mt-1.5 block text-soft">{c.short}</span>
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-teal text-white transition-transform duration-500 ease-soft group-hover:rotate-45"><Arrow /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
