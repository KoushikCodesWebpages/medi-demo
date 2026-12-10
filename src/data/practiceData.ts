export interface ClinicLocation {
  id: string;
  suburb: string;
  facility: string;
  streetAddress: string;
  postcode: string;
  fullAddress: string;
  mapsUrl: string;
  regionTag: string;
}

export interface ClinicalServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  conditions: string[];
  therapies: string[];
}

export interface DiagnosticProcedure {
  title: string;
  category: "Diagnostic Study" | "Interventional Procedure" | "Specialist Care";
  description: string;
}

export interface StaffMember {
  name: string;
  role: string;
  credentials?: string;
  summary: string;
}

export const PRACTICE_INFO = {
  doctorName: "Dr Hari Adoni",
  formalName: "Dr. Hari Adoni",
  entityName: "Hari B K Adoni Pty Ltd",
  entityTagline: "Care for Respiratory and Sleep patients",
  groupName: "Western Respiratory & Sleep",
  groupRegion: "METRO",
  tagline: "Breathe Easy, Sleep Well",
  specialtyTitle: "Specialist Respiratory & Sleep Physician",
  preferredWebsite: "https://drhariadoni.com.au",
  preferredDomainDisplay: "drhariadoni.com.au",
  groupWebsite: "https://www.westernrespiratorysleep.com",
  groupDomainDisplay: "westernrespiratorysleep.com",
  phoneDisplay: "(08) 6200 0877",
  phoneRaw: "+61862000877",
  faxDisplay: "(08) 6200 7467",
  email: "reception@westernrespiratorysleep.com",
  healthlinkEdi: "wstnresp",
  qualifications: [
    {
      code: "FRACP (2013)",
      title: "Fellow of the Royal Australasian College of Physicians",
      institution: "Adult Respiratory & Sleep Medicine",
    },
    {
      code: "MBBS",
      title: "Bachelor of Medicine, Bachelor of Surgery",
      institution: "Rajiv Gandhi University, India",
    },
  ],
  languages: [
    { name: "English", code: "en", nativeLabel: "English" },
    { name: "Tamil", code: "ta", nativeLabel: "தமிழ்" },
  ],
  bioParagraphs: [
    "Dr Hari Adoni is a specialist respiratory and sleep physician practicing with Western Respiratory & Sleep across clinics in Perth, Western Australia, alongside public and private appointments at Joondalup Health Campus.",
    "Dr Adoni specialises in comprehensive respiratory and sleep medicine covering a wide spectrum of pulmonary diseases and sleep disorders — from asthma, COPD, interstitial lung disease, and lung cancer through to obstructive sleep apnoea, insomnia, and narcolepsy.",
    "With extensive procedural and inpatient experience, Dr Adoni arranges and performs diagnostic lung function tests, home and hospital-based sleep studies, bronchoscopy, endobronchial ultrasound (EBUS), and pleural catheter procedures, while delivering personalised CPAP, Bilevel ventilation, and advanced asthma therapies.",
  ],
  staff: [
    {
      name: "Dr. Hari Adoni",
      role: "Specialist Respiratory & Sleep Physician",
      credentials: "MBBS, FRACP (2013)",
      summary:
        "Consults across Joondalup, Marangaroo, and Canning Vale clinics (in-person and telehealth), and provides public, private, and inpatient care at Joondalup Health Campus.",
    },
    {
      name: "Pavitrasree Gurusamy",
      role: "Practice Manager",
      summary:
        "Coordinates patient appointments, GP referrals, diagnostic sleep study and lung function bookings, and clinic enquiries for Hari B K Adoni Pty Ltd.",
    },
  ] satisfies StaffMember[],
  clinicalCategories: [
    {
      id: "respiratory",
      title: "Respiratory Medicine",
      subtitle: "Comprehensive pulmonary diagnosis & long-term management",
      description:
        "Evidence-based specialist investigation and tailored management across acute, chronic, and complex lung conditions.",
      conditions: [
        "Asthma (including severe & refractory asthma)",
        "Chronic Obstructive Pulmonary Disease (COPD)",
        "Bronchiectasis",
        "Chronic Cough",
        "Interstitial Lung Disease (ILD)",
        "Lung Cancer assessment & diagnostic workup",
        "Allergy-related airway concerns",
        "Occupational Lung Concerns",
        "Respiratory Failure management",
      ],
      therapies: [
        "Advanced targeted treatments for asthma",
        "Inhaled & airway clearance optimization",
        "Multidisciplinary lung cancer & ILD investigation",
        "Inpatient acute respiratory care",
      ],
    },
    {
      id: "sleep",
      title: "Sleep Medicine",
      subtitle: "Restorative sleep diagnostics & ventilation therapies",
      description:
        "Thorough evaluation and ongoing clinical support for sleep-disordered breathing and neurological or behavioural sleep disorders.",
      conditions: [
        "Obstructive Sleep Apnoea (OSA)",
        "Sleep-Disordered Breathing",
        "Insomnia",
        "Narcolepsy",
        "Daytime hypersomnolence & related sleep concerns",
      ],
      therapies: [
        "CPAP (Continuous Positive Airway Pressure) therapy & support",
        "Bilevel non-invasive ventilation therapy",
        "Home-based & attended hospital sleep study interpretation",
        "Long-term mask, pressure & adherence review",
      ],
    },
  ] satisfies ClinicalServiceCategory[],
  proceduresAndDiagnostics: [
    {
      title: "Specialist Consultations (In-Person & Telehealth)",
      category: "Specialist Care",
      description:
        "Comprehensive outpatient respiratory and sleep consultations across three Perth metro clinics, with telehealth available for eligible patients. Consultations offered in English and Tamil.",
    },
    {
      title: "Home & Hospital-Based Sleep Studies",
      category: "Diagnostic Study",
      description:
        "Arrangement and specialist reporting of both ambulatory home sleep apnoea tests and full attended inpatient hospital polysomnography.",
    },
    {
      title: "Comprehensive Lung Function Testing",
      category: "Diagnostic Study",
      description:
        "Full respiratory physiology testing including spirometry, gas transfer (DLCO), lung volumes, and airway assessment to accurately characterize pulmonary disease.",
    },
    {
      title: "Bronchoscopy",
      category: "Interventional Procedure",
      description:
        "Direct minimally invasive endoscopic examination of the airways for diagnostic sampling, infection evaluation, and lesion investigation.",
    },
    {
      title: "Endobronchial Ultrasound (EBUS) & Biopsy",
      category: "Interventional Procedure",
      description:
        "Ultrasound-guided bronchoscopic sampling of mediastinal and hilar lymph nodes or pulmonary lesions for accurate staging and tissue diagnosis.",
    },
    {
      title: "Intercostal & Indwelling Pleural Catheters",
      category: "Interventional Procedure",
      description:
        "Insertion and management of intercostal catheters (ICC) and indwelling pleural catheters (IPC) for pleural effusions and pleural disease.",
    },
  ] satisfies DiagnosticProcedure[],
  clinics: [
    {
      id: "joondalup",
      suburb: "Joondalup",
      facility: "Suite 1, Level 1, Joondalup House",
      streetAddress: "8 Davidson Terrace",
      postcode: "WA 6027",
      fullAddress:
        "Suite 1, Level 1, Joondalup House, 8 Davidson Terrace, Joondalup WA 6027",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Suite+1+Level+1+Joondalup+House+8+Davidson+Terrace+Joondalup+WA+6027",
      regionTag: "Northern Suburbs",
    },
    {
      id: "marangaroo",
      suburb: "Marangaroo",
      facility: "Highclere Specialist Centre",
      streetAddress: "53 Highclere Blvd",
      postcode: "WA 6064",
      fullAddress:
        "Highclere Specialist Centre, 53 Highclere Blvd, Marangaroo WA 6064",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Highclere+Specialist+Centre+53+Highclere+Blvd+Marangaroo+WA+6064",
      regionTag: "North-Central Metro",
    },
    {
      id: "canning-vale",
      suburb: "Canning Vale",
      facility: "Suite 11, Level 2, QueensGate Specialist Centre",
      streetAddress: "2 Queensgate Drive",
      postcode: "WA 6155",
      fullAddress:
        "Suite 11, Level 2, QueensGate Specialist Centre, 2 Queensgate Drive, Canning Vale WA 6155",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=QueensGate+Specialist+Centre+2+Queensgate+Drive+Canning+Vale+WA+6155",
      regionTag: "Southern Suburbs",
    },
  ] satisfies ClinicLocation[],
  hospitals: [
    {
      name: "Joondalup Health Campus",
      role: "Public Appointments & Inpatient Respiratory Care",
      location: "Joondalup, WA",
    },
    {
      name: "Ramsay Private at Joondalup Health Campus",
      role: "Private Inpatient Care, Sleep Studies & Bronchoscopic Procedures",
      location: "Joondalup, WA",
    },
  ],
  groupMetroNetwork: ["Canning Vale", "Joondalup", "Marangaroo", "Yokine"],
} as const;

/**
 * Resolves the active deployment origin (Netlify's URL env var or NEXT_PUBLIC_SITE_URL),
 * falling back to the preferred production domain.
 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    PRACTICE_INFO.preferredWebsite;
  return raw.replace(/\/+$/, "");
}
