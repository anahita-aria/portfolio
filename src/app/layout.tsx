import type { Metadata } from "next";
import { Aldrich, Inter, JetBrains_Mono, Manrope, Montserrat, Poppins, Rowdies, Space_Grotesk, Zen_Dots } from "next/font/google";
import "./globals.css";
import "./site.css";
import { SiteShell } from "@/components/site/site-shell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

const zenDots = Zen_Dots({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-zen-dots",
});

const aldrich = Aldrich({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-aldrich",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

const rowdies = Rowdies({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-rowdies",
});

export const metadata: Metadata = {
  title: "Anahita Aria · Senior Product Designer",
  description:
    "Portfolio of Anahita Aria, a Senior Product Designer with 8+ years in fintech, crypto and design systems, shipping UI to production with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} ${poppins.variable} ${montserrat.variable} ${zenDots.variable} ${aldrich.variable} ${manrope.variable} ${rowdies.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
