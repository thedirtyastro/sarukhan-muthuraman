import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarukhan — Full Stack Developer",
  description:
    "Sarukhan is a Full Stack Developer in Bangalore building thoughtful digital experiences, products and interfaces.",
  metadataBase: new URL("https://sarukhan.dev"),
  openGraph: {
    title: "Sarukhan — Full Stack Developer",
    description:
      "Thoughtful digital experiences, products and interfaces. A quiet digital publication about one person and the things he creates.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans">
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}