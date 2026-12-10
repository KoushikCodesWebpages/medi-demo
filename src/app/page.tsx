import React from "react";
import Image from "next/image";
import {
  Stethoscope,
  Moon,
  Wind,
  Building2,
  MapPin,
  Phone,
  Mail,
  Printer,
  Award,
  Languages,
  Users,
  Video,
  CheckCircle2,
  ArrowRight,
  FileSpreadsheet,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { LungLogo } from "@/components/LungLogo";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CopyEdiButton } from "@/components/CopyEdiButton";
import { Reveal } from "@/components/Reveal";
import { StatsStrip } from "@/components/StatsStrip";
import { BreathingGuide } from "@/components/BreathingGuide";
import { ProceduresShowcase } from "@/components/ProceduresShowcase";
import { ClinicsExplorer } from "@/components/ClinicsExplorer";
import { MobileQuickBar } from "@/components/MobileQuickBar";
import { PRACTICE_INFO } from "@/data/practiceData";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-border-subtle bg-gradient-to-b from-surface-sage/90 via-background to-background pt-8 pb-14 sm:pt-16 sm:pb-28">
          {/* Decorative Ambient Background Accents & Drawn Respiratory Wave */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-teal/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-brand-rose/22 blur-3xl"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 180"
            fill="none"
            className="pointer-events-none absolute bottom-2 left-0 w-full opacity-25"
          >
            <path
              d="M0 110 C 180 40, 320 160, 520 95 C 720 30, 880 155, 1200 75"
              stroke="#3A6B61"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="hero-wave-path"
            />
          </svg>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Staggered Physician Headline & Core Credentials */}
              <div className="lg:col-span-7">
                <div className="hero-stagger-1 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-brand-teal/25 bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-teal-dark shadow-2xs">
                  <LungLogo className="h-5 w-5 object-contain" size={24} priority />
                  <span>
                    {PRACTICE_INFO.groupName.toUpperCase()} &middot; PERTH{" "}
                    {PRACTICE_INFO.groupRegion}
                  </span>
                </div>

                <h1 className="hero-stagger-2 mt-5 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  {PRACTICE_INFO.formalName}
                </h1>

                <div className="hero-stagger-2">
                  <p className="mt-2.5 text-lg font-semibold text-brand-teal sm:text-xl">
                    {PRACTICE_INFO.specialtyTitle}{" "}
                    <span className="font-normal text-foreground/70">
                      &mdash; MBBS, FRACP (2013)
                    </span>
                  </p>

                  <p className="mt-1 text-sm font-medium text-brand-rose-dark">
                    {PRACTICE_INFO.entityName} &ndash;{" "}
                    {PRACTICE_INFO.entityTagline}
                  </p>
                </div>

                <p className="hero-stagger-3 mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
                  Providing specialist respiratory and sleep medicine care across{" "}
                  <strong className="font-semibold text-foreground">
                    Joondalup, Marangaroo, and Canning Vale
                  </strong>{" "}
                  clinics in Perth, Western Australia, alongside public, private,
                  and inpatient specialist roles at{" "}
                  <strong className="font-semibold text-foreground">
                    Joondalup Health Campus
                  </strong>
                  .
                </p>

                {/* Primary CTAs with tactile lift & arrow slide */}
                <div className="hero-stagger-4 mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
                  <a
                    href="#contact"
                    className="lively-btn group inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-brand-teal px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-teal-dark"
                  >
                    <span>Appointments &amp; Referrals</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={`tel:${PRACTICE_INFO.phoneRaw}`}
                    className="lively-btn inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-brand-teal/35 bg-surface px-6 py-3 text-base font-semibold text-brand-teal-dark hover:bg-surface-sage"
                  >
                    <Phone className="h-4 w-4 text-brand-teal" aria-hidden="true" />
                    <span>{PRACTICE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href="#locations"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-foreground/80 hover:text-brand-teal-dark underline underline-offset-4 transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-brand-teal" aria-hidden="true" />
                    <span>Explore 3 Metro Clinics</span>
                  </a>
                </div>

                {/* Quick Pill Badges */}
                <dl className="hero-stagger-5 mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="lively-card rounded-xl border border-border-subtle bg-surface/90 p-3.5">
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-teal-dark">
                      <Video className="h-4 w-4" aria-hidden="true" />
                      <span>Consultations</span>
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      In-person &amp; Telehealth
                    </dd>
                  </div>

                  <div className="lively-card rounded-xl border border-border-subtle bg-surface/90 p-3.5">
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-teal-dark">
                      <Languages className="h-4 w-4" aria-hidden="true" />
                      <span>Languages</span>
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      English &amp; Tamil (<span lang="ta">தமிழ்</span>)
                    </dd>
                  </div>

                  <div className="lively-card rounded-xl border border-border-subtle bg-surface/90 p-3.5">
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-teal-dark">
                      <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                      <span>Healthlink EDI</span>
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-foreground">
                      {PRACTICE_INFO.healthlinkEdi}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Column: Dr. Hari Adoni Portrait & Specialist Profile Card */}
              <div className="lg:col-span-5 hero-portrait-enter">
                <div className="lively-card group relative overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-md">
                  {/* Framed Portrait Header */}
                  <div className="relative flex flex-col items-center bg-gradient-to-b from-surface-sage via-surface-sage/50 to-brand-rose/18 px-5 sm:px-6 pt-5 sm:pt-7 pb-0 border-b border-border-subtle">
                    {/* Floating Brand Logo Badge */}
                    <div className="self-end sm:self-auto sm:absolute sm:top-4 sm:right-4 flex items-center gap-1.5 sm:gap-2 rounded-2xl border border-border-subtle bg-surface/95 px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-2xs">
                      <LungLogo className="h-5 w-5 sm:h-6 sm:w-6 object-contain" size={28} priority />
                      <span className="text-[11px] sm:text-xs font-semibold text-brand-teal-dark">
                        {PRACTICE_INFO.tagline}
                      </span>
                    </div>

                    <div className="relative mt-2 sm:mt-4 flex w-full max-w-[230px] sm:max-w-[270px] justify-center">
                      <Image
                        src="/images/dr-hari-adoni.png"
                        alt="Dr. Hari Adoni, Specialist Respiratory and Sleep Physician"
                        width={372}
                        height={464}
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 640px) 210px, 270px"
                        className="h-auto w-52 sm:w-64 object-contain drop-shadow-sm transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  {/* Credentials & Summary Strip Below Portrait */}
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-4">
                      <div>
                        <h2 className="font-serif text-xl font-semibold text-foreground">
                          {PRACTICE_INFO.formalName}
                        </h2>
                        <p className="text-xs font-medium text-brand-teal-dark">
                          MBBS (Rajiv Gandhi University) &middot; FRACP (2013)
                        </p>
                      </div>
                      <span className="inline-flex items-center rounded-full bg-surface-sage px-2.5 py-1 text-xs font-semibold text-brand-teal-dark">
                        Perth, WA
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm" role="list">
                      <li className="flex items-start gap-2.5">
                        <Wind
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                          aria-hidden="true"
                        />
                        <span className="text-foreground/85">
                          <strong className="font-semibold text-foreground">
                            Respiratory:
                          </strong>{" "}
                          Asthma, COPD, bronchiectasis, ILD, lung cancer,
                          chronic cough &amp; pleural procedures
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Moon
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                          aria-hidden="true"
                        />
                        <span className="text-foreground/85">
                          <strong className="font-semibold text-foreground">
                            Sleep Medicine:
                          </strong>{" "}
                          OSA, CPAP &amp; Bilevel ventilation, insomnia,
                          narcolepsy &amp; sleep studies
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                          aria-hidden="true"
                        />
                        <span className="text-foreground/85">
                          <strong className="font-semibold text-foreground">
                            Hospitals:
                          </strong>{" "}
                          Joondalup Health Campus (Public &amp; Ramsay Private)
                        </span>
                      </li>
                    </ul>

                    <div className="mt-5 rounded-2xl bg-surface-sage p-3.5 border border-brand-teal/15 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-teal-dark">
                          Practice Manager
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          Pavitrasree Gurusamy
                        </p>
                      </div>
                      <a
                        href={`mailto:${PRACTICE_INFO.email}`}
                        className="lively-btn inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-surface px-3.5 py-1.5 text-xs font-semibold text-brand-teal-dark border border-border-subtle hover:border-brand-teal"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Email Reception</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ANIMATED NUMERIC STATS OVERLAP STRIP */}
        <StatsStrip />

        {/* ABOUT & STAFF SECTION */}
        <section id="about" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Narrative */}
              <Reveal className="lg:col-span-7" direction="up">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-teal">
                  Physician Profile
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  About {PRACTICE_INFO.formalName}
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/85">
                  {PRACTICE_INFO.bioParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Qualifications & Accreditations Cards */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {PRACTICE_INFO.qualifications.map((qual) => (
                    <div
                      key={qual.code}
                      className="lively-card rounded-2xl border border-border-subtle bg-surface p-5 shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center rounded-md bg-surface-sage px-2.5 py-1 text-xs font-bold text-brand-teal-dark">
                          {qual.code}
                        </span>
                        <Award
                          className="h-4 w-4 text-brand-rose-dark"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-foreground">
                        {qual.title}
                      </h3>
                      <p className="mt-1 text-sm text-foreground/70">
                        {qual.institution}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Interactive Calm Breathing Exercise Card */}
                <div className="mt-8">
                  <BreathingGuide />
                </div>
              </Reveal>

              {/* Right Column: Our Staff & Languages */}
              <Reveal
                className="lg:col-span-5 flex flex-col gap-6"
                direction="up"
                delayMs={140}
              >
                <div className="lively-card rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7 shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <Users
                      className="h-5 w-5 text-brand-teal"
                      aria-hidden="true"
                    />
                    <h2 className="font-serif text-2xl font-semibold text-foreground">
                      Our Staff
                    </h2>
                  </div>
                  <p className="mt-1.5 text-sm text-foreground/75">
                    {PRACTICE_INFO.entityName} &ndash;{" "}
                    {PRACTICE_INFO.entityTagline}
                  </p>

                  <ul className="mt-5 space-y-4" role="list">
                    {PRACTICE_INFO.staff.map((person) => {
                      const isDoctor = person.name.includes("Adoni");
                      return (
                        <li
                          key={person.name}
                          className="lively-card rounded-xl border border-border-subtle bg-background p-4"
                        >
                          <div className="flex items-center gap-3.5">
                            {isDoctor ? (
                              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-border-subtle bg-surface-sage flex items-end justify-center">
                                <Image
                                  src="/images/dr-hari-adoni.png"
                                  alt=""
                                  width={56}
                                  height={70}
                                  className="h-14 w-14 object-cover object-top"
                                />
                              </div>
                            ) : (
                              <div
                                aria-hidden="true"
                                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-sage font-serif text-lg font-semibold text-brand-teal-dark"
                              >
                                PG
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-base font-semibold text-foreground">
                                  {person.name}
                                </h3>
                                {person.credentials && (
                                  <span className="text-xs font-semibold text-brand-teal-dark">
                                    {person.credentials}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-brand-rose-dark mt-0.5">
                                {person.role}
                              </p>
                            </div>
                          </div>
                          <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                            {person.summary}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Bilingual Consultations Highlight */}
                <div className="lively-card rounded-2xl border border-brand-teal/25 bg-surface-sage p-6">
                  <div className="flex items-start gap-3.5">
                    <Languages
                      className="h-6 w-6 shrink-0 text-brand-teal-dark mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        Consultations in English &amp; Tamil
                      </h3>
                      <p className="mt-1 text-sm text-foreground/80">
                        Dr Adoni consults fluently in both{" "}
                        <strong className="font-semibold text-foreground">
                          English
                        </strong>{" "}
                        and{" "}
                        <strong className="font-semibold text-foreground">
                          Tamil (<span lang="ta">தமிழ்</span>)
                        </strong>{" "}
                        for in-person clinic visits and telehealth appointments.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CLINICAL AREAS & SERVICES SECTION */}
        <section
          id="services"
          className="border-y border-border-subtle bg-surface py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-teal">
                Clinical Areas &amp; Services
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Specialist Respiratory &amp; Sleep Medicine
              </h2>
              <p className="mt-3 text-base text-foreground/80 sm:text-lg">
                Comprehensive evaluation, diagnostic testing, and longitudinal
                care tailored to patients with acute or chronic lung disease and
                sleep disorders.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {PRACTICE_INFO.clinicalCategories.map((category, idx) => {
                const isResp = category.id === "respiratory";
                return (
                  <Reveal
                    key={category.id}
                    delayMs={idx * 130}
                    direction="scale"
                    className="flex"
                  >
                    <article className="lively-card group flex flex-1 flex-col rounded-3xl border border-border-subtle bg-background p-6 sm:p-8 shadow-2xs">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                            isResp
                              ? "bg-brand-teal text-white"
                              : "bg-brand-rose/40 text-brand-teal-dark"
                          }`}
                        >
                          {isResp ? (
                            <Wind className="h-6 w-6" aria-hidden="true" />
                          ) : (
                            <Moon className="h-6 w-6" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-foreground">
                            {category.title}
                          </h3>
                          <p className="text-xs font-medium text-brand-teal-dark">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                        {category.description}
                      </p>

                      <div className="mt-6">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/70">
                          Conditions Treated
                        </h4>
                        <ul
                          className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                          role="list"
                        >
                          {category.conditions.map((condition) => (
                            <li
                              key={condition}
                              className="flex items-start gap-2 rounded-lg p-1 -m-1 text-sm text-foreground/90 transition-colors hover:bg-surface-sage/70"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                                aria-hidden="true"
                              />
                              <span>{condition}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-border-subtle pt-5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/70">
                          Therapies &amp; Clinical Management
                        </h4>
                        <ul className="mt-3 space-y-2" role="list">
                          {category.therapies.map((therapy) => (
                            <li
                              key={therapy}
                              className="flex items-start gap-2 text-sm font-medium text-brand-teal-dark"
                            >
                              <ShieldCheck
                                className="mt-0.5 h-4 w-4 shrink-0 text-brand-rose-dark"
                                aria-hidden="true"
                              />
                              <span>{therapy}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* DIAGNOSTICS, PROCEDURES & HOSPITAL INPATIENT CARE */}
        <section id="procedures" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-teal">
                  Diagnostics &amp; Interventional Care
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Tests, Procedures &amp; Hospital Care
                </h2>
                <p className="mt-3 text-base text-foreground/80">
                  Dr Adoni arranges and performs diagnostic investigations and
                  therapeutic respiratory procedures, as well as caring for
                  admitted respiratory inpatients at Joondalup Health Campus.
                </p>
              </div>
              <a
                href="#contact"
                className="lively-btn inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-brand-teal/35 bg-surface px-4 py-2.5 text-sm font-semibold text-brand-teal-dark hover:bg-surface-sage"
              >
                <Stethoscope className="h-4 w-4" aria-hidden="true" />
                <span>Refer for Procedure or Study</span>
              </a>
            </Reveal>

            <Reveal delayMs={100}>
              <ProceduresShowcase />
            </Reveal>
          </div>
        </section>

        {/* CLINIC LOCATIONS & HOSPITAL AFFILIATIONS */}
        <section
          id="locations"
          className="border-y border-border-subtle bg-surface-sage/60 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-teal">
                Perth Metro Consulting Rooms
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Clinic Locations &amp; Hospital Affiliations
              </h2>
              <p className="mt-3 text-base text-foreground/80">
                Select any consulting room below to preview its location on the
                interactive map. All bookings are centrally coordinated through
                Western Respiratory &amp; Sleep reception on{" "}
                <a
                  href={`tel:${PRACTICE_INFO.phoneRaw}`}
                  className="font-semibold text-brand-teal-dark underline underline-offset-2"
                >
                  {PRACTICE_INFO.phoneDisplay}
                </a>
                .
              </p>
            </Reveal>

            {/* Interactive Clinic Cards + Live Map Explorer */}
            <Reveal delayMs={100}>
              <ClinicsExplorer />
            </Reveal>

            {/* Hospital Affiliations Banner */}
            <Reveal
              delayMs={180}
              className="mt-10 rounded-3xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-2xs"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-teal">
                    <HeartPulse className="h-4 w-4" aria-hidden="true" />
                    <span>Inpatient &amp; Procedural Facilities</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-foreground">
                    Hospital Affiliations
                  </h3>
                  <p className="mt-1.5 text-sm text-foreground/80">
                    Dr Adoni holds public and private specialist roles providing
                    acute respiratory inpatient management, attended sleep
                    studies, and bronchoscopic procedures.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex-1 lg:max-w-2xl">
                  {PRACTICE_INFO.hospitals.map((hospital) => (
                    <div
                      key={hospital.name}
                      className="lively-card rounded-2xl border border-border-subtle bg-background p-4"
                    >
                      <div className="flex items-start gap-3">
                        <Building2
                          className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal"
                          aria-hidden="true"
                        />
                        <div>
                          <h4 className="text-sm font-semibold text-foreground">
                            {hospital.name}
                          </h4>
                          <p className="mt-1 text-xs text-foreground/75 leading-relaxed">
                            {hospital.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT & REFERRALS SECTION */}
        <section id="contact" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left Column: Direct Contact & GP Referral Information */}
              <Reveal className="lg:col-span-5 space-y-6" direction="up">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-teal">
                    Contact &amp; GP Referrals
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    Get in Touch
                  </h2>
                  <p className="mt-3 text-base text-foreground/80">
                    All appointments, diagnostic tests, and referrals across
                    Joondalup, Marangaroo, and Canning Vale are coordinated by
                    our reception team.
                  </p>
                </div>

                {/* Direct Contact Card */}
                <div className="lively-card rounded-2xl border border-border-subtle bg-surface p-6 shadow-2xs space-y-4">
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Central Reception Details
                  </h3>

                  <dl className="space-y-3.5 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-foreground/65">
                          Telephone
                        </dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                          <a
                            href={`tel:${PRACTICE_INFO.phoneRaw}`}
                            className="hover:text-brand-teal-dark underline underline-offset-2"
                          >
                            {PRACTICE_INFO.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Printer
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-foreground/65">
                          Fax
                        </dt>
                        <dd className="mt-0.5 font-medium text-foreground">
                          {PRACTICE_INFO.faxDisplay}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-foreground/65">
                          Email
                        </dt>
                        <dd className="mt-0.5 font-medium text-foreground break-all">
                          <a
                            href={`mailto:${PRACTICE_INFO.email}`}
                            className="hover:text-brand-teal-dark underline underline-offset-2"
                          >
                            {PRACTICE_INFO.email}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Users
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-foreground/65">
                          Practice Manager
                        </dt>
                        <dd className="mt-0.5 font-medium text-foreground">
                          Pavitrasree Gurusamy
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                {/* GP & Electronic Referral Box */}
                <div className="lively-card rounded-2xl border border-brand-teal/30 bg-surface-sage p-6">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Information for Referring Doctors
                  </h3>
                  <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                    Electronic referrals for{" "}
                    <strong className="font-semibold text-foreground">
                      {PRACTICE_INFO.formalName}
                    </strong>{" "}
                    are welcomed via Healthlink EDI, fax, or email. Urgent
                    clinical consultations and procedural referrals (EBUS,
                    bronchoscopy, pleural disease, sleep studies) can be flagged
                    directly with our Practice Manager.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <CopyEdiButton ediCode={PRACTICE_INFO.healthlinkEdi} />
                  </div>
                </div>
              </Reveal>

              {/* Right Column: Accessible Enquiry Form */}
              <Reveal
                className="lg:col-span-7"
                direction="up"
                delayMs={140}
              >
                <EnquiryForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER — Inspired by Western Respiratory & Sleep PDF Footer */}
      <footer className="respiratory-footer-pattern text-white">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-24 sm:py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5 shadow-2xs">
                  <LungLogo className="h-9 w-9 object-contain" size={40} />
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-white">
                    {PRACTICE_INFO.formalName}
                  </p>
                  <p className="text-xs text-white/80">
                    {PRACTICE_INFO.entityName} &ndash;{" "}
                    {PRACTICE_INFO.entityTagline}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/85 max-w-md">
                Specialist Respiratory &amp; Sleep Physician (MBBS, FRACP)
                consulting with {PRACTICE_INFO.groupName} across Perth, Western
                Australia.
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-rose">
                Consulting Clinics
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-white/90" role="list">
                {PRACTICE_INFO.clinics.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold">{c.suburb}:</span>{" "}
                    <span className="text-white/80">
                      {c.streetAddress}, {c.postcode}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-rose">
                Contact &amp; Links
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-white/90" role="list">
                <li>
                  <a
                    href={`tel:${PRACTICE_INFO.phoneRaw}`}
                    className="hover:text-brand-rose transition-colors"
                  >
                    T {PRACTICE_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="text-white/80">F {PRACTICE_INFO.faxDisplay}</li>
                <li>
                  <a
                    href={`mailto:${PRACTICE_INFO.email}`}
                    className="hover:text-brand-rose transition-colors break-all"
                  >
                    {PRACTICE_INFO.email}
                  </a>
                </li>
                <li className="text-white/85">
                  Healthlink EDI:{" "}
                  <code className="font-mono font-semibold text-brand-rose">
                    {PRACTICE_INFO.healthlinkEdi}
                  </code>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-white/85 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-white">
                {PRACTICE_INFO.tagline}
              </p>
              <p className="mt-0.5 text-white/80">
                <strong className="font-semibold text-white">METRO</strong>{" "}
                {PRACTICE_INFO.groupMetroNetwork.join(" | ")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={PRACTICE_INFO.preferredWebsite}
                className="font-semibold text-white hover:text-brand-rose underline underline-offset-4"
              >
                {PRACTICE_INFO.preferredDomainDisplay}
              </a>
              <span aria-hidden="true" className="text-white/40">
                |
              </span>
              <a
                href={PRACTICE_INFO.groupWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white/90 hover:text-brand-rose underline underline-offset-4"
              >
                {PRACTICE_INFO.groupDomainDisplay}
              </a>
            </div>
          </div>
        </div>
      </footer>

      <MobileQuickBar />
    </>
  );
}
