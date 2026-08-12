import type { Metadata } from "next";
import { Outfit, Spectral } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const spectral = Spectral({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://agendio.cl"),
  title: "Agendio | Gestión Integral para Alojamientos Turísticos",
  description:
    "Centraliza y gestiona las reservas, horarios, huéspedes y pagos de tu cabaña, hostal u hospedaje en una sola plataforma intuitiva y automatizada.",
  keywords: [
    "gestión de alojamientos",
    "reservas de cabañas",
    "agendio",
    "software para hostales",
    "administración de hospedajes",
  ],
  authors: [{ name: "Agendio" }],
  creator: "Agendio",
  publisher: "Agendio",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Agendio | Gestión Integral para Alojamientos Turísticos",
    description:
      "Centraliza y gestiona las reservas, horarios, huéspedes y pagos de tu cabaña, hostal u hospedaje en una sola plataforma intuitiva y automatizada.",
    url: "https://agendio.cl",
    siteName: "Agendio",
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/images/ui_dashboard_es.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Agendio - Plataforma de gestión integral para alojamientos turísticos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agendio | Gestión Integral para Alojamientos Turísticos",
    description:
      "Centraliza y gestiona las reservas, horarios, huéspedes y pagos de tu cabaña, hostal u hospedaje en una sola plataforma intuitiva.",
    images: ["/images/ui_dashboard_es.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${spectral.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
