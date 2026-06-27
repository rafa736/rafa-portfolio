import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rafa | Informatics Engineering Student",
  description:
    "Portfolio Rafa – mahasiswa Teknik Informatika UMRAH yang membangun solusi berbasis web, mobile, dan machine learning.",
  keywords: [
    "Rafa",
    "portfolio",
    "web developer",
    "machine learning",
    "UMRAH",
    "Tanjungpinang",
    "Next.js",
    "Flutter",
  ],
  authors: [{ name: "Rafa" }],
  creator: "Rafa",
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Rafa | Informatics Engineering Student",
    description:
      "Portfolio Rafa – mahasiswa Teknik Informatika UMRAH Tanjungpinang.",
    siteName: "Rafa Portfolio",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rafa Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafa | Informatics Engineering Student",
    description: "Portfolio Rafa – web, mobile & machine learning developer.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
