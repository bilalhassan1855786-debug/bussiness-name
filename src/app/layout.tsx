import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NameForge — AI Business Name Generator",
  description: "Generate 50 unique business names for your niche with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}