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
  title: "Cristian Lair — Senior Software Engineer",
  description:
    "Portfolio de Cristian Lair, Senior Software Engineer / Backend Developer especializado en Go, Node.js y Python, microservicios e integraciones financieras.",
  openGraph: {
    title: "Cristian Lair — Senior Software Engineer",
    description:
      "Backend Developer especializado en Go, Node.js y Python, microservicios, integraciones financieras e ingeniería asistida por IA.",
    type: "website",
    locale: "es_AR",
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
