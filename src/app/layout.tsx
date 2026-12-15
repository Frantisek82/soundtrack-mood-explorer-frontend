import "./globals.css";
import type { Metadata, Viewport } from "next";
import Navbar from "@/src/components/Navbar";

export const metadata: Metadata = {
  title: "Soundtrack Explorer",
  description: "Discover movie soundtracks by mood and atmosphere",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="bg-black text-white min-h-dvh flex flex-col"
        suppressHydrationWarning
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
