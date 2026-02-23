import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Ekene Akubue — Vibe Coder Portfolio",
  description:
    "Ekene Akubue is a vibe coder building sleek, high-performance web experiences. Projects, skills, and contact.",
  openGraph: {
    title: "Ekene Akubue — Vibe Coder Portfolio",
    description:
      "Sleek, high-performance web experiences. Projects, skills, and contact.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ekene Akubue — Vibe Coder Portfolio",
    description:
      "Sleek, high-performance web experiences. Projects, skills, and contact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
