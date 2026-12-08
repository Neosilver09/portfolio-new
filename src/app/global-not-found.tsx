import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { Aurora } from "@/components/layout/Aurora";
import { NotFoundBody } from "@/components/layout/NotFoundBody";

export const metadata: Metadata = {
  title: "404 — Anishan Sebanathan",
  description: "Page not found / Page introuvable",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-dvh bg-paper text-ink">
        <Aurora />
        <main>
          <NotFoundBody />
        </main>
      </body>
    </html>
  );
}
