import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Product } from "@/components/product";
import { GlobalTransfers } from "@/components/global-transfers";
import { GiftCards } from "@/components/gift-cards";
import { MarketsMarquee } from "@/components/markets-marquee";
import { TrustStrip } from "@/components/trust-strip";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustStrip />
      <MarketsMarquee />
      <Reveal delay={0.05}>
        <Stats />
      </Reveal>
      <Reveal>
        <GiftCards />
      </Reveal>
      <Product />
      <Reveal>
        <GlobalTransfers />
      </Reveal>
      <Reveal>
        <FinalCta />
      </Reveal>
      <Footer />
    </main>
  );
}
