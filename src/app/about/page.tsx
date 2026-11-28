import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Σχετικά με τη ZILOLEX",
  description:
    "Γνωρίστε τη ZILOLEX στην Αθήνα: αποστολή, όραμα, αξίες και συμμόρφωση με τον Ν. 5038/2023 στον συντονισμό μετάκλησης και εγκατάστασης στην Ελλάδα.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageClient />;
}
