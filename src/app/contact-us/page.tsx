import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact Us | Decofice",
  description:
    "Every great space begins with a conversation. Plan a 30-minute call with Decofice or reach our project, support, partnerships and careers teams directly.",
};

export default function Page() {
  return <ContactPage heroImage="/contact/image 139.png" />;
}
