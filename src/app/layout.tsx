import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "URL2Code — Convert any website into HTML, CSS, and JavaScript.",
  description: "Transform any website into clean HTML, CSS, and JavaScript using AI-powered visual inspection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-screen w-full overflow-x-hidden flex flex-col">{children}</body>
    </html>
  );
}
