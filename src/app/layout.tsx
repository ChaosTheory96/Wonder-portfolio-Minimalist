import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wander-travel.vercel.app"),
  title: {
    default: "Wander — Discover the World",
    template: "%s | Wander",
  },
  description: "Curated journeys to the world's most breathtaking destinations. An immersive travel experience.",
  keywords: ["travel", "destinations", "adventure", "wanderlust", "curated travel"],
  openGraph: {
    title: "Wander — Discover the World",
    description: "Curated journeys to the world's most breathtaking destinations.",
    url: "https://wander-travel.vercel.app",
    siteName: "Wander",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Wander — Discover the World",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wander — Discover the World",
    description: "Curated journeys to the world's most breathtaking destinations.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
