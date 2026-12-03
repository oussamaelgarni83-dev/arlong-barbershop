import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARLONG BARBERSHOP | Marseille",
  description:
    "Your neighborhood barbershop in Marseille. Fresh cuts, fades and beard trims at fair prices, with student discounts.",
  openGraph: {
    title: "ARLONG BARBERSHOP | Marseille",
    description:
      "Your neighborhood barbershop in Marseille. Fresh cuts, fades and beard trims at fair prices, with student discounts.",
      siteName: "ARLONG BARBERSHOP",
      type: "website",
      url: "https://arlong-barbershop.vercel.app",
  },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
