import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shahriar-sabbir-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Md. Abu Shahriar Sabbir | Cybersecurity & Digital Forensics",
  description:
    "Portfolio of Md. Abu Shahriar Sabbir — Final-year B.Sc. in Software Engineering (Major in Cyber Security) student at Daffodil International University specializing in Digital Forensics, Cybersecurity, Vulnerability Assessment, and Secure Software Development.",
  keywords: [
    "Md. Abu Shahriar Sabbir",
    "Shahriar Sabbir",
    "Cybersecurity Portfolio",
    "Digital Forensics",
    "Software Engineering",
    "Daffodil International University",
    "SOC Analyst",
    "Laravel Developer",
    "CICIDS2017",
    "Explainable AI",
  ],
  authors: [{ name: PERSONAL_INFO.fullName }],
  creator: PERSONAL_INFO.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Md. Abu Shahriar Sabbir | Cybersecurity & Digital Forensics",
    description:
      "Final-year Software Engineering student (Major in Cyber Security) at DIU. Explore projects in Digital Forensics (DFEMS), Explainable AI Intrusion Detection, and Full-Stack Software Engineering.",
    siteName: "Md. Abu Shahriar Sabbir Portfolio",
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 800,
        alt: "Md. Abu Shahriar Sabbir — Cybersecurity & Digital Forensics Enthusiast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Abu Shahriar Sabbir | Cybersecurity & Digital Forensics",
    description:
      "Final-year Software Engineering student (Major in Cyber Security) at Daffodil International University.",
    images: ["/images/profile.jpg"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-navy-950 text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
