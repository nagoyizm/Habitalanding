import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource/spectral/latin-400.css";
import "@fontsource/spectral/latin-500.css";
import "@fontsource/spectral/latin-600.css";
import "@fontsource/spectral/latin-700.css";
import "@fontsource/spectral/latin-800.css";
import "./globals.css";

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
        className="antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
