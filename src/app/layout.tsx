import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import CustomCursor from "@/components/motion/CustomCursor";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} \u2014 ${site.role} & Creative Developer`,
    template: `%s \u2014 ${site.name}`,
  },
  description:
    "Obilo Judah is a self-taught full-stack developer building fast, accessible, production-grade web products with React, Next.js, and TypeScript.",
  keywords: [
    "Obilo Judah",
    "Frontend Engineer",
    "Full-Stack Developer",
    "Next.js Developer Nigeria",
    "React Developer",
    "TypeScript",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} \u2014 ${site.role} & Creative Developer`,
    description:
      "Portfolio of Obilo Judah: React, Next.js, and TypeScript builds engineered for speed, clarity, and craft.",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} \u2014 ${site.role} & Creative Developer`,
    description:
      "Portfolio of Obilo Judah: React, Next.js, and TypeScript builds engineered for speed, clarity, and craft.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${mono.variable}`}>
      <body className="bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
