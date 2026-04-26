import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppCTA from "@/components/WhatsAppCTA";

const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });
const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: "Studio IORA | Creative Production & Photography",
  description: "Visual storytelling through fashion & art. Understated elegance by Vasu Rana.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-sans bg-iora-beige text-iora-dark antialiased`}>
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <WhatsAppCTA />
      </body>
    </html>
  );
}