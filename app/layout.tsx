import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASTROSPHERE // Spacecraft Telemetry & Cosmo-Atlas Dashboard",
  description: "Futuristic interactive panel for interplanetary space exploration, telemetry tracking, physical orbit simulation, and simulated central AI companion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
