import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "1step | Software Operativo a Medida",
  description: "Eliminamos procesos manuales en negocios de servicios en 30 días. Software operativo a medida que ahorra tiempo y dinero.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
        <Script src="https://forja-starter-e30c16.1stepcontacto.workers.dev/widget.js"
        data-color="#3b82f6"
        strategy="afterInteractive" />
      </body>
    </html>
  );
}
