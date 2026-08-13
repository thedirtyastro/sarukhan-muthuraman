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
  metadataBase: new URL("https://sarukhan.dev"),
  title: {
    default: "Sarukhan — Frontend Engineer",
    template: "%s — Sarukhan",
  },
  description:
    "Sarukhan is a Frontend Engineer in Bangalore building thoughtful digital experiences — Web3 platforms, FinTech products, and polished interfaces.",
  keywords: ["Sarukhan", "Frontend Engineer", "Next.js", "React", "Web3", "Bangalore", "UI Developer"],
  authors: [{ name: "Sarukhan", url: "https://sarukhan.dev" }],
  creator: "Sarukhan",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    url: "https://sarukhan.dev",
    siteName: "Sarukhan",
    title: "Sarukhan — Frontend Engineer",
    description:
      "Sarukhan is a Frontend Engineer in Bangalore building thoughtful digital experiences — Web3 platforms, FinTech products, and polished interfaces.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sarukhan — Frontend Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thedirtyastro",
    creator: "@thedirtyastro",
    title: "Sarukhan — Frontend Engineer",
    description:
      "Frontend Engineer in Bangalore building Web3 platforms, FinTech products, and polished interfaces.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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