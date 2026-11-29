import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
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
  title: "Viztech Studios — We turn ideas into digital products",
  description:
    "Viztech Studios is an independent technology and digital product studio: Android applications, websites, UI/UX design and digital experiences — for its own products and for clients. Makers of Aiserie Tracks and the Indulge Playas Club storefront.",
  keywords: [
    "Viztech Studios",
    "app development",
    "Android app development",
    "website development",
    "UI UX design",
    "digital product studio",
    "React Native",
    "Next.js",
    "Philippines",
  ],
  authors: [{ name: "Viztech Studios" }],
  icons: {
    icon: [
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Viztech Studios — We turn ideas into digital products",
    description:
      "An independent technology and digital product studio: applications, websites and UI/UX design — designed, built, launched and maintained by one team.",
    siteName: "Viztech Studios",
    type: "website",
    url: "https://viztechstudios.online",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Viztech Studios — We turn ideas into digital products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Viztech Studios",
    description:
      "An independent technology and digital product studio: applications, websites and UI/UX design.",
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
      </body>
    </html>
  );
}
