import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PROTOCOL: ZERO — Sector 01",
  description:
    "Presentación oficial del prototipo de sigilo y exploración PROTOCOL: ZERO. Menú, mecánicas, paso a paso, controles y capturas reales del juego.",
  keywords: ["PROTOCOL ZERO", "Godot", "videojuego", "sigilo", "Sector 01"],
  openGraph: {
    title: "PROTOCOL: ZERO — Sector 01",
    description:
      "Una instalación a oscuras. Sin memoria. Cinco objetivos para volver a encender el sistema ZERO.",
    locale: "es_ES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05080b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
