import type { Metadata } from "next";
import { AboutPage } from "@/components/about/about-page";

export const metadata: Metadata = {
  title: "About Us | Decofice",
  description:
    "Rooted in India. Designing for the world. Discover Decofice's story, mission and vision for architecture, interiors and construction under one roof.",
};

export default function Page() {
  return (
    <AboutPage
      heroImage="/about/Minimalist Concrete Pavilion at Sunset 1.png"
      storyImage="/about/image 117.png"
      promiseImage="/about/image 122.png"
      growthImage="/about/antonio-janeski-CHVTt0aGbx0-unsplash 1.png"
    />
  );
}
