import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "LANORE - Luxury You Live In | Premium Lifestyle Clothing",
  description: "LANORE is a modern lifestyle clothing brand built around quiet confidence, movement, and everyday luxury. Discover signature essentials, urban tailored pieces, and limited collections.",
  keywords: "luxury clothing, premium basics, minimalist fashion, sustainable fashion, everyday luxury, timeless wardrobe",
  authors: [{ name: "LANORE" }],
  openGraph: {
    title: "LANORE - Luxury You Live In",
    description: "Designed for those who move quietly but confidently. Premium lifestyle clothing for the modern individual.",
    type: "website",
    siteName: "LANORE",
  },
  twitter: {
    card: "summary_large_image",
    title: "LANORE - Luxury You Live In",
    description: "Premium lifestyle clothing. Timeless design. Everyday luxury.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'var(--color-charcoal)',
              color: 'var(--color-bone)',
              padding: '1rem 1.5rem',
              borderRadius: 'var(--radius-sm)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.9rem',
            },
          }}
        />
        <Navigation />
        <Cart />
        <main style={{ paddingTop: '73px', minHeight: 'calc(100vh - 73px)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
