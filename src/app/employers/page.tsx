import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import EmployersPageClient from "./EmployersPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Για Εργοδότες — Στελέχωση & Μετάκληση Προσωπικού",
  description:
    "Λύσεις στελέχωσης και μετάκλησης εργαζομένων από τρίτες χώρες για ελληνικές επιχειρήσεις σε κατασκευές, βιομηχανία, τουρισμό και εστίαση.",
  path: "/employers",
});

export default function EmployersPage() {
  return <EmployersPageClient />;
}
