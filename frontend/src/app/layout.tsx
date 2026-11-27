import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CustomCursor from "@/components/layout/CustomCursor";
import GateIntro from "@/components/intro/GateIntro";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.url;

export const metadata: Metadata = {
  title: { default: SITE_CONFIG.title, template: "%s | Kishan Tiwari" },
  description: SITE_CONFIG.description,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "./",
  },
  keywords: [
    "Kishan Tiwari",
    "Aspiring Full-Stack Software Engineer",
    "Python",
    "Flask",
    "FastAPI",
    "AWS",
    "Full-Stack Developer",
    "Machine Learning Integration",
    "Mumbai",
    "kishantech.me",
  ],
  authors: [{ name: "Kishan Tiwari", url: siteUrl }],
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: siteUrl,
    siteName: "Kishan Tiwari",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kishan Tiwari",
  jobTitle: "Aspiring Full-Stack Software Engineer",
  url: "https://kishantech.me",
  sameAs: [
    "https://github.com/Tiwari-kishan02",
    "https://www.linkedin.com/in/kishan-tiwari785b2a3b1",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Rajiv Gandhi College, Vashi (University of Mumbai)",
  },
  knowsAbout: [
    "Python",
    "Flask",
    "FastAPI",
    "JavaScript",
    "AWS",
    "Full-Stack Web Development",
    "Machine Learning Integration",
    "Data Structures & Algorithms in C++",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="bg-surface-950 text-slate-200 antialiased overflow-x-hidden font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <GateIntro />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
