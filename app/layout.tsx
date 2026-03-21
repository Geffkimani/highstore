import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import AgeVerification from "@/components/AgeVerification";
import DiscreteBanner from "@/components/DiscreteBanner";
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
  title: "HighStore | Premium Cannabis Confections",
  description: "Bake the world a better place with our premium weed cookies and gummies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-50 overflow-x-hidden">
        <CartProvider>
          <AgeVerification />
          <DiscreteBanner />
          {children}
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
