import { Geist_Mono, Inter, Manrope, Newsreader } from "next/font/google";

export const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal"], // no italic is used on the site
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

/** PilotEat wordmark only: one weight, not preloaded (it sits below the fold). */
export const manrope = Manrope({
  subsets: ["latin"],
  weight: "600",
  display: "swap",
  preload: false,
});

export const fontVariables = `${newsreader.variable} ${inter.variable} ${geistMono.variable}`;

/**
 * Final state for reveal and "AI" animations when JavaScript is off: every
 * text is visible, streams are complete, skeletons resolved, runs finished.
 */
export const noJsCss = [
  "[data-reveal],.hero-in,.morph-w{animation:none!important;opacity:1!important;filter:none!important;transform:none!important}",
  ".hero-think{animation:none!important;opacity:0!important}.ai-glow,.ai-bloom{display:none!important}",
  "[data-stream] .sw{opacity:1!important;filter:none!important}",
  "[data-stream] .hl{background-size:100% 100%!important}",
  "[data-skel] .skel-val{opacity:1!important}[data-skel] .skel-bar{display:none!important}",
  ".status-run .sp-label{opacity:0!important}.status-run .sp-result{opacity:1!important;transform:none!important}",
  ".status-run .sp-check,[data-plan] .plan-check{stroke-dashoffset:0!important}",
  ".status-run .run-node::after,.status-run .run-seg::after,[data-plan] .plan-box::before{transform:none!important}",
  "[data-plan] .plan-item{opacity:1!important;transform:none!important}",
].join("");
