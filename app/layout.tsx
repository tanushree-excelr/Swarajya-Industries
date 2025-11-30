import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { generateMetadata as genMeta, siteConfig } from "@/lib/seo";
import JsonLd from "@/components/json-ld";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = genMeta({
  title: "Premium Fabrication Solutions",
  description: siteConfig.description,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <JsonLd />
        <link rel="canonical" href="https://swarajyaindustries.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1B4B9C" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

