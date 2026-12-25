import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CustomCursor from "@/components/layout/CustomCursor";
import GateIntro from "@/components/intro/GateIntro";
import SnowfallCanvas from "@/components/ui/SnowfallCanvas";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.url;
const siteTitle = "Kishan Tiwari | Aspiring Full-Stack Software Engineer";
const siteDescription =
  "B.Sc. IT student building Python web apps and security tools with Flask and FastAPI. Projects: PipeGuard, SafetyNet+, Chitti. Open to internships.";

export const metadata: Metadata = {
  title: { default: siteTitle, template: "%s | Kishan Tiwari" },
  description: siteDescription,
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
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Kishan Tiwari",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
    "https://leetcode.com/u/KishanOps/",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Rajiv Gandhi College, Vashi (University of Mumbai)",
  },
  knowsAbout: [
    "Python",
    "Flask",
    "FastAPI",
    "PostgreSQL",
    "HTMX",
    "JavaScript",
    "AWS",
    "Full-Stack Web Development",
    "Phishing Detection",
    "Machine Learning Integration",
    "Data Structures & Algorithms in C++",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        {/* Immediate check to skip intro overlay if already seen in current session */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=new URLSearchParams(window.location.search);if(p.get("intro")!=="1"&&sessionStorage.getItem("kt_intro_seen_v2")==="true"){document.documentElement.classList.add("intro-skipped");}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="bg-surface-950 text-slate-200 antialiased overflow-x-hidden font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <GateIntro />
          <SnowfallCanvas />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="relative z-10">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
