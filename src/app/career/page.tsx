import type { Metadata } from "next";
import { CareerPage } from "@/components/career/career-page";

export const metadata: Metadata = {
  title: "Careers | Decofice",
  description:
    "Build your career at Decofice. Join our growing architecture and interior design team creating exceptional spaces across India.",
};

export default function Page() {
  return <CareerPage />;
}
