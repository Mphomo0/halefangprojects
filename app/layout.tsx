import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Halefang Projects | Construction & Renovations Gauteng",
  description:
    "Halefang Constructions & Projects — quality construction, renovations, painting, roofing, paving, plumbing, and house plans in Gauteng, South Africa. NHBRC registered.",
  keywords: [
    "construction",
    "renovations",
    "building",
    "Gauteng",
    "South Africa",
    "house plans",
    "roofing",
    "plumbing",
    "painting",
    "paving",
  ],
  openGraph: {
    title: "Halefang Projects | Construction & Renovations Gauteng",
    description:
      "Quality construction, renovations, and house plans across Gauteng. NHBRC registered.",
    type: "website",
    locale: "en_ZA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-[100dvh] flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
