import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { themeScript } from "@/lib/themes";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Raheem Khan — Full Stack Web Developer | React, Next.js, FastAPI",
  description:
    "Raheem Khan is a full stack web developer with 2.5+ years of experience, now at Terra Rex Energy in Noida. React, Next.js, TypeScript, FastAPI and MySQL apps, Zoho CRM automation, and client websites in production.",
  keywords: [
    "Raheem Khan",
    "Full Stack Web Developer",
    "React Developer",
    "FastAPI",
    "Zoho CRM",
    "Next.js",
    "MERN Stack",
    "Jaunpur",
    "F&R Studios",
  ],
  openGraph: {
    title: "Raheem Khan — Full Stack Web Developer",
    description:
      "Fast, secure, business-ready web apps with React, Next.js and FastAPI, shipped for real businesses.",
    type: "website",
    url: "/",
    siteName: "Raheem Khan",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F1EC" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0E" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${grotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
