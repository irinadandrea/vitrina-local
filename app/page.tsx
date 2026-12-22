import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problems, Services, Steps } from "@/components/Sections";
import { Plans } from "@/components/Plans";
import { Faq } from "@/components/Faq";
import { Contact, FloatingContact } from "@/components/Contact";
import { Assistant } from "@/components/Assistant";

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
      <Assistant />
      <FloatingContact />
    </>
  );
}
