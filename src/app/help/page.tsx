import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Faq } from "@/components/faq";

export const metadata: Metadata = {
  title: "Help center",
  description: "Answers and support for GredoEx wallets, bills, crypto, and transfers.",
};

export default function HelpPage() {
  return (
    <main>
      <Header />
      <div className="bg-gx-bg pt-4">
        <Faq />
      </div>
      <Footer />
    </main>
  );
}
