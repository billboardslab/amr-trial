import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Attar Creative Studio",
  description: "Internal marketing creative builder for Al Attar products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
