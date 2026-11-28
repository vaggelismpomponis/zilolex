import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Επικοινωνία & Φόρμα Αιτήματος Προσωπικού",
  description:
    "Επικοινωνήστε με τη ZILOLEX στο Παλαιό Φάληρο, Αθήνα. Υποβάλετε αίτημα στελέχωσης, συνεργασίας ή σπουδών και μιλήστε απευθείας με την ομάδα μας.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
