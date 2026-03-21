import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";  // optional – delete if you have no globals.css

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Xtream Mirror Proxy",
  description: "Private Xtream Codes proxy with admin panel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
