
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Satyam Kuwar | QA Engineer",
    template: "%s | Satyam Kuwar",
  },

  description:
    "Satyam Kuwar is a QA Engineer specializing in Manual Testing, Automation Testing, API Testing, Playwright, Selenium, and Postman.",

  keywords: [
    "Satyam Kuwar",
    "QA Engineer",
    "Quality Assurance Engineer",
    "Software Tester",
    "Manual Testing",
    "Automation Testing",
    "API Testing",
    "Playwright",
    "Selenium",
    "Postman",
    "Software Testing Portfolio",
  ],

  authors: [{ name: "Satyam Kuwar" }],
  creator: "Satyam Kuwar",
  publisher: "Satyam Kuwar",

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Satyam Kuwar | QA Engineer",
    description:
      "Explore Satyam Kuwar's QA portfolio, including Manual Testing, Automation Testing, API Testing, and software testing projects.",
    siteName: "Satyam Kuwar Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Satyam Kuwar - QA Engineer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Satyam Kuwar | QA Engineer",
    description:
      "QA Engineer specializing in Manual Testing, Automation Testing, and API Testing.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  themeColor: "#0a0e27",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased selection:bg-accent/30 selection:text-white`}
      >
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
