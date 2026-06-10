import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phantasma — Digital Assets That Evolve",
  description:
    "Phantasma SmartNFTs evolve, adapt, and interact with digital worlds. The home of intelligent digital assets on a carbon negative Layer 1 blockchain.",
};

export const viewport: Viewport = {
  themeColor: "#07060f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}