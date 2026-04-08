import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agucci Studio Hair Salon & Spa | Luxury Salon Demo",
  description:
    "Premium concept website for Agucci Studio Hair Salon & Spa in Mississauga, designed to feel luxurious, polished, and conversion-focused."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
