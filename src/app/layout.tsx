import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "1step | Software Operativo a Medida",
  description: "Software a medida, automatizaciones y un asistente de IA propio para que tu negocio deje de perder tiempo en tareas manuales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
        <Script src="https://forja-starter-e30c16.1stepcontacto.workers.dev/widget.js"
        data-color="#34c759"
        strategy="afterInteractive" />
      </body>
    </html>
  );
}