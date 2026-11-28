import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PartnershipsPageClient from "./PartnershipsPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Στρατηγικές Συνεργασίες & Διεθνή Δίκτυα",
  description:
    "Συνεργαστείτε με τη ZILOLEX: τοπικός συνεργάτης στην Ελλάδα για διεθνή γραφεία recruitment, πανεπιστήμια, κολέγια και εκπαιδευτικούς οργανισμούς.",
  path: "/partnerships",
});

export default function PartnershipsPage() {
  return <PartnershipsPageClient />;
}
