import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J.S. King'eero Pork Centre | Good Food, Great Taste",
  description:
    "Fresh, flavour-packed pork and Kenyan favourites at J.S. King'eero. Find our menu, offers and how to reach us.",
  keywords: ["King'eero", "pork", "Kenyan food", "pork fry", "mukimo", "J.S. King'eero Pork Centre"],
  openGraph: {
    title: "J.S. King'eero Pork Centre",
    description: "Good Food. Great Taste. Find your next favourite plate.",
    type: "website",
  },
  icons: {
    icon: "/logo.jpg",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
