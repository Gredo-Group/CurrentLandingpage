import type { Metadata } from "next";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";
import "lenis/dist/lenis.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gredoex.com"),
  title: {
    default: "GredoEx | Fiat, Crypto, Bills & Cards",
    template: "%s | GredoEx",
  },
  description:
    "One app for fiat wallets, bill payments, crypto buy/sell and swaps, dollar cards, and cross-border transfers.",
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "GredoEx | Fiat, Crypto, Bills & Cards",
    description:
      "Fund with a virtual account. Pay bills. Trade crypto. Spend with dollar cards.",
    url: "https://www.gredoex.com",
    siteName: "GredoEx",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
