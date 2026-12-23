import type { Metadata } from "next";
import { connection } from "next/server";
import { ContactPage } from "@/components/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact Us | Decofice",
  description:
    "Every great space begins with a conversation. Plan a 30-minute call with Decofice or reach our project, support, partnerships and careers teams directly.",
};

export default async function Page() {
  await connection();
  const initialDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return <ContactPage initialDate={initialDate} heroImage="/contact/image 139.png" />;
}
