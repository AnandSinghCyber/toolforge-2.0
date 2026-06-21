import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ToolForge",
  description: "All-in-one platform for 50+ powerful online tools",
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