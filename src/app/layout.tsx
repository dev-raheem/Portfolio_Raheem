import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { identity } from "@/lib/content";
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
  title: "Raheem Khan — Full Stack Web Developer in Noida, India",
  description:
    "Raheem Khan is a full stack web developer in Noida, India, with 2.5+ years building React, Next.js, TypeScript and FastAPI apps. See his projects, resume and contact.",
  applicationName: "Raheem Khan",
  authors: [{ name: "Raheem Khan", url: SITE_URL }],
  creator: "Raheem Khan",
  publisher: "Raheem Khan",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  keywords: [
    "Raheem Khan",
    "RAHEEMKHAN",
    "Raheem Khan developer",
    "Raheem Khan Noida",
    "Raheem Khan portfolio",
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
    type: "profile",
    firstName: "Raheem",
    lastName: "Khan",
    url: "/",
    siteName: "Raheem Khan",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raheem Khan — Full Stack Web Developer",
    description: "Fast, secure, business-ready web apps with React, Next.js and FastAPI, shipped for real businesses.",
    creator: identity.xHandle,
    site: identity.xHandle,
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
      lang="en-IN"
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
