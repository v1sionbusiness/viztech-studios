import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/site/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://viztechstudios.online"),
  alternates: { canonical: "/" },
  title: "Viztech Studios — Apps, websites & interfaces",
  description:
    "Viztech Studios is an independent studio building signed Android APKs, fast websites and interface systems. Makers of Aiserie Tracks and the Indulge Playas Club storefront.",
  keywords: [
    "Viztech Studios",
    "APK development",
    "Android app studio",
    "website creation",
    "UI design",
    "React Native",
    "Next.js",
  ],
  authors: [{ name: "Viztech Studios" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "Viztech Studios — Apps, websites & interfaces",
    description:
      "Signed Android APKs, fast websites and interface systems from a small senior team.",
    siteName: "Viztech Studios",
    type: "website",
    url: "https://viztechstudios.online",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Viztech Studios — Apps, websites and interfaces, built to ship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Viztech Studios",
    description:
      "Signed Android APKs, fast websites and interface systems from a small senior team.",
    images: ["/og.jpg"],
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
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
