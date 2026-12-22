import localFont from "next/font/local";

export const sora = localFont({
  src: [
    { path: "../../public/fonts/sora-300.ttf", weight: "300" },
    { path: "../../public/fonts/sora-400.ttf", weight: "400" },
    { path: "../../public/fonts/sora-600.ttf", weight: "600" },
    { path: "../../public/fonts/sora-700.ttf", weight: "700" },
  ],
  variable: "--font-sora-family",
  display: "swap",
});

export const cormorant = localFont({
  src: [
    { path: "../../public/fonts/cormorant-garamond-400.ttf", weight: "400" },
    { path: "../../public/fonts/cormorant-garamond-700.ttf", weight: "700" },
  ],
  variable: "--font-cormorant-family",
  display: "swap",
});

export const manrope = localFont({
  src: [
    { path: "../../public/fonts/manrope-400.ttf", weight: "400" },
    { path: "../../public/fonts/manrope-500.ttf", weight: "500" },
    { path: "../../public/fonts/manrope-600.ttf", weight: "600" },
    { path: "../../public/fonts/manrope-700.ttf", weight: "700" },
  ],
  variable: "--font-manrope-family",
  display: "swap",
});

export const openSans = localFont({
  src: [
    { path: "../../public/fonts/open-sans-400.ttf", weight: "400" },
    { path: "../../public/fonts/open-sans-600.ttf", weight: "600" },
    { path: "../../public/fonts/open-sans-700.ttf", weight: "700" },
  ],
  variable: "--font-open-sans-family",
  display: "swap",
});
