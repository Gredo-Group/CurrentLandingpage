import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Product } from "@/components/product";
import { HowTo } from "@/components/how-to";
import { GlobalTransfers } from "@/components/global-transfers";
import { GiftCards } from "@/components/gift-cards";
import { Markets } from "@/components/markets";
import { MarketsMarquee } from "@/components/markets-marquee";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <MarketsMarquee />
      <Reveal delay={0.05}>
        <Stats />
      </Reveal>
      <Reveal>
        <GiftCards />
      </Reveal>
      <Product />
      {/* <HowTo /> */}
      <Reveal>
        <GlobalTransfers />
      </Reveal>
    
      {/* <Reveal>
        <Markets />
      </Reveal> */}
      {/* <Reveal>
        <Faq />
      </Reveal> */}
      <Reveal>
        <FinalCta />
      </Reveal>
      <Footer />
    </main>
  );
}
