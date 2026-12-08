import { Geist_Mono, Inter, Newsreader } from "next/font/google";

export const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontVariables = `${newsreader.variable} ${inter.variable} ${geistMono.variable}`;

/** Final state for reveal animations when JavaScript is off. */
export const noJsCss =
  "[data-reveal],.hero-in,.hero-type{animation:none!important;opacity:1!important;filter:none!important;transform:none!important}.hero-caret{animation:none!important;opacity:0!important}";
