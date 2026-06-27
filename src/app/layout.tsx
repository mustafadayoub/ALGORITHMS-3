import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "خوارزميات 3 | ENG MUSTAFA DAYOUB",
  description:
    "منصة تعليمية تفاعلية لمقرر خوارزميات وبنى معطيات 3 — Designed & Developed by ENG MUSTAFA DAYOUB",
  authors: [{ name: "ENG MUSTAFA DAYOUB" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
