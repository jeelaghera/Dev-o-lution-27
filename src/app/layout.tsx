import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Loader } from "@/components/theme/Loader";
import { ScrollProgress } from "@/components/ScrollProgress";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev-o-lution 2027 | GDG DAU",
  description: "GDG DAU presents Dev-o-lution 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${grotesk.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
  <style>{`
    * {
      cursor: url('https://cdn.cursors-4u.net/previews/rocket-ship-7cdb857c-32.webp') 32 32, auto !important;
    }
  `}</style>
</head>
      <body className="min-h-full flex flex-col">
  <ScrollProgress />
  <Loader />
  {children}
</body>
    </html>
  );
}
