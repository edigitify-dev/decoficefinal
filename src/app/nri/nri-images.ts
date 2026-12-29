type NriPhoto = "hero" | "kerala" | "uttarakhand" | "delhiNcr" | "punjab" | "surveillance";

// Set these to public URLs, such as "/nri/hero.webp".
export const nriImages: Record<NriPhoto, string | undefined> & {
  projects: readonly (string | undefined)[];
  weeklyReport: readonly (string | undefined)[];
} = {
  hero: undefined,
  kerala: undefined,
  uttarakhand: undefined,
  delhiNcr: undefined,
  punjab: undefined,
  surveillance: undefined,
  projects: [undefined, undefined, undefined, undefined],
  weeklyReport: [undefined, undefined, undefined],
};
