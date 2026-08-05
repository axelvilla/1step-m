import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
});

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
      <body className={`${newsreader.variable} ${publicSans.variable}`}>
        {children}
        <Script src="https://forja-starter-e30c16.1stepcontacto.workers.dev/widget.js"
        data-color="#2f5d45"
        strategy="afterInteractive" />
      </body>
    </html>
  );
}
