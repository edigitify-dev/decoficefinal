type FarmhouseImage =
  "hero" | "locations" | "residence" | "pool" | "landscape" | "interiors" | "services";

// Set these to paths relative to public, such as "/farmhouse/hero.webp".
export const farmhouseImages: Record<FarmhouseImage, string | undefined> = {
  hero: "/farmhouse/Untitled-12%201.png",
  locations: "/farmhouse/image%20167.png",
  residence: "/farmhouse/image%20122.png",
  pool: undefined,
  landscape: undefined,
  interiors: undefined,
  services: "/farmhouse/image%20143.png",
};
