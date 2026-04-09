import type { Metadata } from "next";
import { DotGothic16 } from "next/font/google";
import "./globals.css";

const dotGothic = DotGothic16({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dotgothic",
});

export const metadata: Metadata = {
  title: "Shukatsu RPG",
  description: "Retro Pixel Art Text Adventure",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${dotGothic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-dot bg-black text-white">{children}</body>
    </html>
  );
}
