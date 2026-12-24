"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { conditions } from "@/lib/conditions";
import { clinic } from "@/lib/site";

const digits = clinic.phone.replace(/\D/g, "");
const details = [
  { label: "Phone and WhatsApp", value: clinic.phone, href: `tel:+${digits}` },
  { label: "Email", value: clinic.email, href: `mailto:${clinic.email}` },
  { label: "Clinic", value: clinic.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address)}` },
  { label: "Opening hours", value: clinic.hours, href: "" },
].filter((d) => d.value);

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const get = (k: string) => String(new FormData(e.currentTarget).get(k) ?? "").trim();
    const next = {
      ...(get("name") ? {} : { name: "Please enter your name." }),
      ...(get("phone").replace(/\D/g, "").length >= 7 ? {} : { phone: "Please enter a full phone number." }),
    };
    setErrors(next);
    setStatus("");
    const firstBad = Object.keys(next)[0];
    if (firstBad) return (form.current!.elements.namedItem(firstBad) as HTMLElement).focus();

    const text = `Hello Physio-Kanchan, I would like to book an appointment.\n\nName: ${get("name")}\nPhone: ${get("phone")}\nHelp with: ${get("area")}\nPreferred time: ${get("time")}${get("note") ? `\nNote: ${get("note")}` : ""}`;
    if (digits) {
      open(`https://wa.me/${digits}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("WhatsApp is opening with your request. Press send there to finish.");
    } else if (clinic.email) {
      location.href = `mailto:${clinic.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(text)}`;
      setStatus("Your email app is opening with your request. Press send there to finish.");
    } else {
      setStatus("Online booking is not connected yet, so this request was not sent.");
    }
  }

  const field = "mt-2 w-full rounded-2xl border border-[#16302c80] bg-white px-4 py-3.5 text-ink aria-invalid:border-2 aria-invalid:border-[#b3261e]";
  return (
    <section id="contact" className="px-3">
      <div className="mx-auto max-w-[1800px] rounded-card bg-mint px-[max(20px,calc(var(--spacing-gut)-12px))] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="title">Book an appointment</h2>
            <p className="mt-6 max-w-[28em] text-lg">Tell us a little about the problem and when suits you. We will reply to confirm a time.</p>
            <div className="relative mt-9 aspect-[4/3] overflow-hidden rounded-[20px] max-lg:aspect-[16/10]">
              <Image src="/images/waiting-room.webp" alt="A calm clinic waiting area with armchairs and a plant" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            {details.length > 0 && (
              <dl className="mt-10">
                {details.map((d) => (
                  <div key={d.label} className="border-t border-line py-4"><dt className="text-soft">{d.label}</dt><dd className="font-semibold">{d.href ? <Link href={d.href} className="underline underline-offset-4">{d.value}</Link> : d.value}</dd></div>
                ))}
              </dl>
            )}
          </div>
          <form ref={form} onSubmit={submit} noValidate className="grid content-start gap-5 sm:grid-cols-2">
            <label className="font-medium">Your name
              <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-error" className={field} />
              <span id="name-error" className="mt-1.5 block text-[#8f1d17]">{errors.name}</span>
            </label>
            <label className="font-medium">Phone number
              <input name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="phone-error" className={field} />
              <span id="phone-error" className="mt-1.5 block text-[#8f1d17]">{errors.phone}</span>
            </label>
            <label className="font-medium">What do you need help with?
              <select name="area" className={field}>{conditions.map((c) => <option key={c.slug}>{c.name}</option>)}<option>Injury from a crash</option><option>Something else</option></select>
            </label>
            <label className="font-medium">Preferred time
              <select name="time" className={field}><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Weekend</option></select>
            </label>
            <label className="font-medium sm:col-span-2">Anything else? (optional)
              <textarea name="note" rows={3} className={field} />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" className="btn btn-solid cursor-pointer">Send request</button>
              <p role="status" className="mt-4 min-h-6">{status}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
