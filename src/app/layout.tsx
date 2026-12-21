import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";
const geist = localFont({src:"./fonts/GeistVF.woff", variable:"--font-inter"});

export const metadata: Metadata = {
  title: "Syeda Gulzar Bano – Portfolio",
  description:
    "Karachi-based Forward Deployed Engineer and AI Engineer building learning tools, MCP servers and full-stack applications.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} bg-gray-950 text-gray-100 antialiased`}
        style={{
          fontFamily: "var(--font-inter)",
        }}
      >
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
