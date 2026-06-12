import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProductPulse AI — Find winning products before they saturate",
  description:
    "AI-powered ecommerce product research. Score any product on demand, margin, trend and competition, scan competitors, and generate marketing in seconds.",
  keywords: ["product research", "dropshipping", "ecommerce", "shopify", "winning products", "ad spy"],
  openGraph: {
    title: "ProductPulse AI",
    description: "Find winning products before they saturate.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0C12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="app-bg min-h-screen antialiased">{children}</body>
    </html>
  );
}
