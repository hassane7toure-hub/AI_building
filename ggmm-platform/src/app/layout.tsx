import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GGMM — Commerce de gros, BTP & Logistique",
    template: "%s | GGMM",
  },
  description:
    "GGMM — groupe multi-pôles : commerce de gros, BTP & travaux publics, logistique et transport.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${jakarta.variable} ${cormorant.variable} font-sans`}>{children}</body>
    </html>
  );
}
