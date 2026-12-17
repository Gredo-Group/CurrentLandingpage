import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete Account",
  description:
    "Request deletion of your GredoEx account and associated personal data. Provided for Google Play Data safety account deletion requirements.",
  alternates: { canonical: "https://www.gredoex.com/delete-account" },
};

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
