import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raheem Khan — Frontend Engineer · Universe of Code",
  description:
    "The cosmic engine of Raheem Khan: a frontend engineer from Jaunpur, India, building MERN-stack universes with React, Next.js, and an obsession for motion and performance.",
  keywords: [
    "Raheem Khan",
    "Frontend Engineer",
    "React Developer",
    "MERN Stack",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    title: "Raheem Khan — Frontend Engineer · Universe of Code",
    description:
      "A living universe simulation. Explore the cosmic engine of a frontend engineer.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#04050D",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${inter.variable} ${jetbrains.variable} dark`}
    >
      <body className="font-body antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
