import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "H+ | Humanity Plus",
  description:
    "H+ (Humanity Plus) connects founders, builders, and researchers to form high-impact teams around real missions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
