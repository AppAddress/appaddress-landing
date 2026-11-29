import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { COMPANY_NAME, TAGLINE } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const OG_DESCRIPTION =
  "A product house crafting software that solves real problems — effective, tailored, and lasting.";

export const viewport: Viewport = {
  themeColor: "#16161d",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://appaddress.net"),
  // `default` renders as-is on the homepage; `template` wraps each child page's
  // own title, e.g. the privacy page renders "Privacy Policy — AppAddress".
  title: {
    default: `${COMPANY_NAME} — ${TAGLINE}`,
    template: `%s — ${COMPANY_NAME}`,
  },
  description:
    "AppAddress is a product house that builds highly effective, custom-made software products. RemindPulse is its flagship.",
  applicationName: COMPANY_NAME,
  keywords: [
    COMPANY_NAME,
    "RemindPulse",
    "product house",
    "custom software development",
    "WhatsApp appointment reminders",
    "software studio India",
  ],
  authors: [{ name: COMPANY_NAME, url: "https://appaddress.net" }],
  creator: COMPANY_NAME,
  publisher: COMPANY_NAME,
  category: "technology",
  openGraph: {
    title: `${COMPANY_NAME} — ${TAGLINE}`,
    description: OG_DESCRIPTION,
    url: "https://appaddress.net",
    siteName: COMPANY_NAME,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: COMPANY_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_NAME} — ${TAGLINE}`,
    description: OG_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://appaddress.net",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans`}>
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
