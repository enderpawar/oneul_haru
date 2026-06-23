import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "오늘 하루",
  description: "연인의 공부 방송을 지켜보는 작은 방",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "오늘 하루",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f2eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700&family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap"
          rel="stylesheet"
          precedence="default"
        />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
