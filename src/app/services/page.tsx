import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Υπηρεσίες Μετάκλησης, Εγκατάστασης & Στέγασης",
  description:
    "Ολοκληρωμένες υπηρεσίες αναζήτησης προσωπικού, διαδικασιών visa και αδειών διαμονής, στέγασης εργαζομένων και υποστήριξης διεθνών φοιτητών στην Ελλάδα.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesPageClient />;
}
