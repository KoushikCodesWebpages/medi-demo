import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { PRACTICE_INFO, getSiteUrl } from "@/data/practiceData";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#326853",
  width: "device-width",
  initialScale: 1,
};

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Dr. Hari Adoni | Specialist Respiratory & Sleep Physician — Perth, WA",
    template: "%s | Dr. Hari Adoni (MBBS, FRACP)",
  },
  applicationName: "Dr. Hari Adoni — Respiratory & Sleep Medicine",
  description:
    "Dr Hari Adoni (MBBS, FRACP) — Specialist Respiratory and Sleep Physician practicing with Western Respiratory & Sleep across Joondalup, Marangaroo, and Canning Vale, WA, and Joondalup Health Campus.",
  keywords: [
    "Dr Hari Adoni",
    "Hari B K Adoni Pty Ltd",
    "Respiratory Physician Perth",
    "Sleep Physician Perth",
    "Western Respiratory & Sleep",
    "Joondalup Health Campus Respiratory",
    "Ramsay Private Joondalup Respiratory",
    "Sleep Apnoea CPAP Perth",
    "Bronchoscopy EBUS Perth",
    "Asthma COPD Specialist WA",
    "Tamil Speaking Doctor Perth",
  ],
  authors: [{ name: PRACTICE_INFO.formalName, url: PRACTICE_INFO.preferredWebsite }],
  creator: PRACTICE_INFO.formalName,
  publisher: PRACTICE_INFO.entityName,
  category: "medical",
  alternates: {
    canonical: "/",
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
  openGraph: {
    title: "Dr. Hari Adoni | Specialist Respiratory & Sleep Physician (MBBS, FRACP)",
    description:
      "Specialist Respiratory & Sleep Medicine across Joondalup, Marangaroo, Canning Vale, and Joondalup Health Campus, Western Australia. T (08) 6200 0877 · Healthlink EDI: wstnresp.",
    url: siteUrl,
    siteName: "Dr. Hari Adoni — Western Respiratory & Sleep",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        secureUrl: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Dr. Hari Adoni (MBBS, FRACP) — Specialist Respiratory & Sleep Physician | Western Respiratory & Sleep, Perth WA",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Hari Adoni | Specialist Respiratory & Sleep Physician — Perth, WA",
    description:
      "Care for Respiratory and Sleep patients across Joondalup, Marangaroo, Canning Vale & Joondalup Health Campus. Consults in English & Tamil.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Hari Adoni (MBBS, FRACP) — Specialist Respiratory & Sleep Physician | Western Respiratory & Sleep, Perth WA",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "Dr. Hari Adoni",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: PRACTICE_INFO.formalName,
    legalName: PRACTICE_INFO.entityName,
    description:
      "Specialist Respiratory and Sleep Physician (MBBS, FRACP) practicing with Western Respiratory & Sleep across Perth, Western Australia, and Joondalup Health Campus.",
    url: PRACTICE_INFO.preferredWebsite,
    image: `${PRACTICE_INFO.preferredWebsite}/images/dr-hari-adoni.png`,
    logo: `${PRACTICE_INFO.preferredWebsite}/images/logo-square.jpg`,
    telephone: PRACTICE_INFO.phoneRaw,
    faxNumber: "+61862007467",
    email: PRACTICE_INFO.email,
    medicalSpecialty: ["Pulmonary", "SleepMedicine"],
    knowsLanguage: ["en", "ta"],
    memberOf: {
      "@type": "MedicalOrganization",
      name: PRACTICE_INFO.groupName,
      url: PRACTICE_INFO.groupWebsite,
      logo: `${PRACTICE_INFO.preferredWebsite}/images/logo-square.jpg`,
    },
    hospitalAffiliation: PRACTICE_INFO.hospitals.map((h) => ({
      "@type": "Hospital",
      name: h.name,
    })),
    location: PRACTICE_INFO.clinics.map((clinic) => ({
      "@type": "MedicalClinic",
      name: `${PRACTICE_INFO.formalName} — ${clinic.suburb} Clinic`,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${clinic.facility}, ${clinic.streetAddress}`,
        addressLocality: clinic.suburb,
        addressRegion: "WA",
        postalCode: clinic.postcode.replace("WA ", ""),
        addressCountry: "AU",
      },
      telephone: PRACTICE_INFO.phoneRaw,
    })),
  };

  return (
    <html
      lang="en"
      id="top"
      className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
