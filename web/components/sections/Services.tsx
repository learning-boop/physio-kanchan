import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { bookingHref } from "@/lib/site";

const services = [
  { name: "Personalised assessment", text: "We talk through your history and check how you move, how strong you are and what you want to get back to.", image: "/images/assessment.webp", alt: "A physiotherapist checking a seated woman’s lower back and hip", focus: "36% 40%" },
  { name: "Hands-on treatment", text: "Manual therapy chosen to suit your symptoms, with the benefits and risks explained before we begin.", image: "/images/hands-on.webp", alt: "A physiotherapist guiding a patient’s leg through a stretch", focus: "58% 45%" },
  { name: "Guided rehabilitation", text: "Exercises shown to you in person, matched to your level and progressed as you are ready.", image: "/images/rehabilitation.webp", alt: "A physiotherapist guiding a woman as she stands up from a chair", focus: "50% 45%" },
  { name: "Your recovery plan", text: "A written plan you can follow at home, reviewed with you as things change.", image: "/images/plan.webp", alt: "A physiotherapist and patient looking at a written plan together", focus: "50% 45%" },
];

export function Services() {
  return (
    <section id="services" className="px-3">
      <div className="mx-auto max-w-[1800px] rounded-card bg-teal px-[max(20px,calc(var(--spacing-gut)-12px))] py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title">Care that starts with listening</h2>
            <p className="mt-6 max-w-[30em] text-lg text-white/85">You know how the problem affects your day. We start there, explain what we find, and agree the next step with you.</p>
            <ButtonLink href={bookingHref} look="light" arrow magnetic className="mt-8">Book an Appointment</ButtonLink>
          </div>
          <ul>
            {services.map((s) => (
              <li key={s.name} className="grid items-center gap-x-8 gap-y-5 border-t border-white/25 py-7 first:border-0 first:pt-0 sm:grid-cols-[minmax(0,15rem)_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 640px) 240px, 100vw" style={{ objectPosition: s.focus }} className="object-cover" />
                </div>
                <div>
                <h3 className="text-[clamp(1.6rem,2.3vw,2.2rem)] leading-tight">{s.name}</h3>
                <p className="mt-2.5 max-w-[34em] text-white/85">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto grid max-w-[1448px] items-center gap-x-20 gap-y-10 px-gut py-24 lg:grid-cols-[1.1fr_1fr] lg:py-36">
      <div className="relative aspect-[5/4] overflow-hidden rounded-card bg-mint">
        <Image src="/images/coaching.webp" alt="A physiotherapist supporting a man’s elbow during a resistance band exercise" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[45%_40%]" />
      </div>
      <div>
        <h2 className="title">Pain can make life feel smaller</h2>
        <p className="mt-6 max-w-[34em] text-lg">You plan around the stairs. You let someone else carry the bags. You sit out the things you used to enjoy. We understand how much that matters.</p>
        <p className="mt-4 max-w-[34em] text-lg text-soft">At Physio-Kanchan you get time to explain what is happening, clear information in plain words, and a plan made with you.</p>
      </div>
    </section>
  );
}
