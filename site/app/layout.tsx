import type { Metadata, Viewport } from "next";
import { Caveat, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Нонна — семейная кофейня в Калининграде",
  description:
    "Кофе, пицца по кусочкам, панини и домашние десерты. Елизаветинская ул., 3. Ежедневно 08:00–20:00.",
};

export const viewport: Viewport = {
  themeColor: "#f5edda",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} ${caveat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
