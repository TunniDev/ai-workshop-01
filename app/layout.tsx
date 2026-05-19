import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next Prisma Auth Demo",
  description: "Email and password auth demo built with Next.js and Prisma.",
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
