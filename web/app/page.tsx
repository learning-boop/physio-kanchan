import { Hero } from "@/components/hero/Hero";
import { Conditions } from "@/components/sections/Conditions";
import { Contact } from "@/components/sections/Contact";
import { About, Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Conditions />
      <Services />
      <About />
      <Contact />
    </>
  );
}
