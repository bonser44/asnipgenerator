import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ASN IP Blocker - Get IP Ranges from AS Numbers",
  description: "Retrieve IP address ranges (prefixes) for any Autonomous System Number using RIPEstat API. View IPv4 and IPv6 prefixes with export options. Free and no API key required.",
  keywords: ["ASN", "IP ranges", "IP prefixes", "Autonomous System", "RIPEstat", "RIPE NCC", "BGP", "network tools"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
