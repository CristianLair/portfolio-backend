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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    : process.env.VERCEL_URL
      ? new URL(`https://${process.env.VERCEL_URL}`)
      : new URL("http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Cristian Lair — Senior Software Engineer",
  description:
    "Portfolio de Cristian Lair, Senior Software Engineer / Backend Developer especializado en Go, Node.js y Python, microservicios e integraciones financieras.",
  openGraph: {
    title: "Cristian Lair — Senior Software Engineer",
    description:
      "Backend Developer especializado en Go, Node.js y Python, microservicios, integraciones financieras e ingeniería asistida por IA.",
    type: "website",
    locale: "es_AR",
    siteName: "Cristian Lair",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cristian Lair — Senior Software Engineer",
    description:
      "Backend Developer especializado en Go, Node.js y Python, microservicios, integraciones financieras e ingeniería asistida por IA.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
