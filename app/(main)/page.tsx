import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import { ComoFunciona } from "@/components/home/como-funciona";
import { Segmentacao } from "@/components/home/segmentacao";
import { CtaFinal } from "@/components/home/cta-final";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ComoFunciona />
      <Segmentacao />
      <CtaFinal />
    </>
  );
}
