import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import StudentsPageClient from "./StudentsPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Σπουδές & Εγκατάσταση Φοιτητών στην Ελλάδα",
  description:
    "Υποστήριξη διεθνών φοιτητών στην Ελλάδα: ενημέρωση για σπουδές, συντονισμός αιτήσεων, visa, άδειες διαμονής και οργάνωση φοιτητικής στέγασης.",
  path: "/students",
});

export default function StudentsPage() {
  return <StudentsPageClient />;
}
