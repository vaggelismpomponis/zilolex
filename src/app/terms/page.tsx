import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import TermsPageClient from "./TermsPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Όροι Χρήσης & Πολιτική Απορρήτου (GDPR)",
  description:
    "Όροι χρήσης και πολιτική απορρήτου της ZILOLEX σε πλήρη συμμόρφωση με τον GDPR (ΕΕ 2016/679), τον Ν. 4624/2019 και τον Ν. 5038/2023.",
  path: "/terms",
});

export default function TermsPage() {
  return <TermsPageClient />;
}
