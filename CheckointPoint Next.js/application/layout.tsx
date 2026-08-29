import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import Nav from "./Components/Nav";
import "./globals.css";

// next/font auto-héberge les polices : pas d'appel à Google au chargement.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

// Métadonnées héritées par toutes les pages
export const metadata: Metadata = {
  title: {
    default: "Bamba Djigal — Développeur web fullstack",
    template: "%s · Bamba Djigal",
  },
  description: "Développeur fullstack à Dakar. Applications web avec Next.js, Node.js et MongoDB.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body
        className={`${bricolage.variable} ${inter.variable} ${jetbrains.variable} font-sans antialiased`}
      >
        <Nav />
        <main>{children}</main>
      
      </body>
    </html>
  );
}
