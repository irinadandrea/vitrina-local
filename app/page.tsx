import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problems, Services, Steps } from "@/components/Sections";
import { Plans } from "@/components/Plans";
import { Faq } from "@/components/Faq";
import { Contact, FloatingWhatsApp } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Steps />
        <Plans />
        <Faq />
        <Contact />
      </main>
      <FloatingWhatsApp />
    </>
  );
}
