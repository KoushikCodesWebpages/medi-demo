"use client";

import React, { useState, useRef } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Mail,
} from "lucide-react";
import { PRACTICE_INFO } from "@/data/practiceData";

type EnquiryType =
  | "In-Person Consultation"
  | "Telehealth Consultation"
  | "GP / Specialist Referral"
  | "Sleep Study / Procedure Enquiry";

type PreferredClinic =
  | "Joondalup"
  | "Marangaroo"
  | "Canning Vale"
  | "First Available / Telehealth";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  preferredClinic: PreferredClinic;
  preferredLanguage: "English" | "Tamil";
  notes: string;
}

type FormErrors = Partial<Record<"fullName" | "email" | "phone" | "notes", string>>;

const ENQUIRY_TYPES: EnquiryType[] = [
  "In-Person Consultation",
  "Telehealth Consultation",
  "GP / Specialist Referral",
  "Sleep Study / Procedure Enquiry",
];

const CLINIC_CHOICES: PreferredClinic[] = [
  "Joondalup",
  "Marangaroo",
  "Canning Vale",
  "First Available / Telehealth",
];

export function EnquiryForm() {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    phone: "",
    enquiryType: "In-Person Consultation",
    preferredClinic: "Joondalup",
    preferredLanguage: "English",
    notes: "",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const notesRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (
    field: "fullName" | "email" | "phone" | "notes",
    val: string
  ): string | undefined => {
    const trimmed = val.trim();
    if (field === "fullName") {
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
    }
    if (field === "email") {
      if (!trimmed) return "Please enter an email address so reception can reply.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Please enter a valid email address (for example, name@example.com).";
      }
    }
    if (field === "phone") {
      if (!trimmed) return "Please enter a contact phone number.";
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 8) {
        return "Please enter a valid phone number including area code or mobile.";
      }
    }
    if (field === "notes") {
      if (!trimmed) {
        return "Please include a brief note regarding your appointment or referral enquiry.";
      }
    }
    return undefined;
  };

  const handleTextChange = (
    field: "fullName" | "email" | "phone" | "notes",
    newValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: newValue }));
    // Per Modern Web Guidance: on input, only clear existing errors once resolved
    if (errors[field]) {
      const nextErr = validateField(field, newValue);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
  };

  const handleBlur = (field: "fullName" | "email" | "phone" | "notes") => {
    const currentValue = values[field];
    // Validate on blur if edited
    if (touched[field] || currentValue.trim().length > 0) {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const err = validateField(field, currentValue);
      setErrors((prev) => {
        const copy = { ...prev };
        if (err) copy[field] = err;
        else delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    const fields: Array<"fullName" | "email" | "phone" | "notes"> = [
      "fullName",
      "email",
      "phone",
      "notes",
    ];

    for (const f of fields) {
      const err = validateField(f, values[f]);
      if (err) nextErrors[f] = err;
    }

    setErrors(nextErrors);
    setTouched({ fullName: true, email: true, phone: true, notes: true });

    // Route keyboard and screen-reader focus to the first invalid field
    if (nextErrors.fullName) {
      fullNameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.notes) {
      notesRef.current?.focus();
      return;
    }

    const summaryBody = [
      `Attention: Pavitrasree Gurusamy (Practice Manager) — ${PRACTICE_INFO.formalName}`,
      `Practice: ${PRACTICE_INFO.entityName} (${PRACTICE_INFO.groupName})`,
      ``,
      `Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Enquiry Type: ${values.enquiryType}`,
      `Preferred Clinic: ${values.preferredClinic}`,
      `Consultation Language: ${values.preferredLanguage}`,
      ``,
      `Enquiry Details:`,
      values.notes.trim(),
    ].join("\n");

    setSubmittedSummary(summaryBody);

    const subject = encodeURIComponent(
      `[${values.enquiryType}] ${values.fullName.trim()} — Dr Hari Adoni (${values.preferredClinic})`
    );
    const body = encodeURIComponent(summaryBody);
    window.location.href = `mailto:${PRACTICE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const mailtoHref = submittedSummary
    ? `mailto:${PRACTICE_INFO.email}?subject=${encodeURIComponent(
        `[${values.enquiryType}] ${values.fullName.trim()} — Dr Hari Adoni (${values.preferredClinic})`
      )}&body=${encodeURIComponent(submittedSummary)}`
    : `mailto:${PRACTICE_INFO.email}`;

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-sm">
      <h3
        id="enquiry-form-heading"
        className="font-serif text-2xl font-semibold text-foreground"
      >
        Appointment &amp; Referral Enquiry
      </h3>
      <p className="mt-1.5 text-sm text-foreground/75">
        Complete the form below to prepare a direct enquiry for{" "}
        <strong className="font-semibold text-foreground">
          Pavitrasree Gurusamy
        </strong>{" "}
        (Practice Manager) at {PRACTICE_INFO.groupName}, or phone{" "}
        <a
          href={`tel:${PRACTICE_INFO.phoneRaw}`}
          className="font-semibold text-brand-teal-dark underline underline-offset-2"
        >
          {PRACTICE_INFO.phoneDisplay}
        </a>
        .
      </p>

      {submittedSummary ? (
        <div
          role="status"
          className="mt-6 rounded-xl border border-brand-teal/30 bg-surface-sage p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="h-6 w-6 shrink-0 text-brand-teal mt-0.5"
              aria-hidden="true"
            />
            <div className="flex-1">
              <h4 className="text-base font-semibold text-foreground">
                Enquiry Ready for Reception
              </h4>
              <p className="mt-1 text-sm text-foreground/80">
                Your email client has been opened addressed to{" "}
                <span className="font-mono text-xs font-semibold text-brand-teal-dark">
                  {PRACTICE_INFO.email}
                </span>
                . If your device does not have a default mail app configured, you
                can copy your formatted enquiry below or call{" "}
                <a
                  href={`tel:${PRACTICE_INFO.phoneRaw}`}
                  className="font-semibold text-brand-teal-dark underline"
                >
                  {PRACTICE_INFO.phoneDisplay}
                </a>
                .
              </p>
              <pre
                role="region"
                aria-label="Formatted enquiry details"
                tabIndex={0}
                className="mt-3 max-h-48 overflow-auto rounded-lg border border-border-subtle bg-surface p-3 text-xs text-foreground/85 whitespace-pre-wrap"
              >
                <code>{submittedSummary}</code>
              </pre>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-teal px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-teal-dark transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-sage transition-colors cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check
                        className="h-4 w-4 text-brand-teal"
                        aria-hidden="true"
                      />
                      <span>Copied Enquiry Text</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Enquiry Text</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedSummary(null)}
                  className="inline-flex min-h-11 items-center rounded-xl px-3 py-2.5 text-sm font-medium text-brand-teal-dark underline underline-offset-2 cursor-pointer"
                >
                  Edit enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form
          aria-labelledby="enquiry-form-heading"
          method="POST"
          action={`mailto:${PRACTICE_INFO.email}`}
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >
          {/* Single combined Full Name field per Modern Web Guidance */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="enquiry-full-name"
              className="text-sm font-semibold text-foreground"
            >
              Full name{" "}
              <span className="text-brand-rose-dark" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={fullNameRef}
              id="enquiry-full-name"
              name="full_name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              maxLength={100}
              value={values.fullName}
              onChange={(e) => handleTextChange("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
              aria-invalid={errors.fullName ? "true" : undefined}
              aria-describedby={
                errors.fullName ? "enquiry-full-name-error" : undefined
              }
              className={`min-h-12 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-base text-foreground transition-colors ${
                errors.fullName
                  ? "border-red-600 bg-red-50/40"
                  : "border-[#768884] focus:border-brand-teal-dark"
              }`}
            />
            {errors.fullName && (
              <p
                id="enquiry-full-name-error"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Email & Phone Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="enquiry-email"
                className="text-sm font-semibold text-foreground"
              >
                Email address{" "}
                <span className="text-brand-rose-dark" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={emailRef}
                id="enquiry-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                required
                value={values.email}
                onChange={(e) => handleTextChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={
                  errors.email ? "enquiry-email-error" : undefined
                }
                className={`min-h-12 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-base text-foreground transition-colors ${
                  errors.email
                    ? "border-red-600 bg-red-50/40"
                    : "border-[#768884] focus:border-brand-teal-dark"
                }`}
              />
              {errors.email && (
                <p
                  id="enquiry-email-error"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="enquiry-phone"
                className="text-sm font-semibold text-foreground"
              >
                Phone number{" "}
                <span className="text-brand-rose-dark" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={phoneRef}
                id="enquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                required
                value={values.phone}
                onChange={(e) => handleTextChange("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                aria-invalid={errors.phone ? "true" : undefined}
                aria-describedby={
                  errors.phone ? "enquiry-phone-error" : undefined
                }
                className={`min-h-12 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-base text-foreground transition-colors ${
                  errors.phone
                    ? "border-red-600 bg-red-50/40"
                    : "border-[#768884] focus:border-brand-teal-dark"
                }`}
              />
              {errors.phone && (
                <p
                  id="enquiry-phone-error"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* Enquiry Type — 4 options exposed as visible radio buttons inside <fieldset> + <legend> */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-foreground">
              Enquiry type
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ENQUIRY_TYPES.map((option, idx) => {
                const radioId = `enquiry-type-${idx}`;
                const isSelected = values.enquiryType === option;
                return (
                  <div
                    key={option}
                    className={`flex min-h-12 items-center gap-2.5 rounded-xl border px-3.5 py-2 transition-colors ${
                      isSelected
                        ? "border-brand-teal bg-surface-sage"
                        : "border-border-subtle bg-surface hover:border-brand-teal/50"
                    }`}
                  >
                    <input
                      id={radioId}
                      type="radio"
                      name="enquiry_type"
                      value={option}
                      checked={isSelected}
                      onChange={() =>
                        setValues((prev) => ({ ...prev, enquiryType: option }))
                      }
                      className="h-4 w-4 shrink-0 accent-brand-teal"
                    />
                    <label
                      htmlFor={radioId}
                      className="flex-1 cursor-pointer py-1 text-sm font-medium text-foreground"
                    >
                      {option}
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Preferred Clinic Location — 4 options exposed as visible radio buttons */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-foreground">
              Preferred clinic location
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CLINIC_CHOICES.map((clinic, idx) => {
                const radioId = `preferred-clinic-${idx}`;
                const isSelected = values.preferredClinic === clinic;
                return (
                  <div
                    key={clinic}
                    className={`flex min-h-12 items-center gap-2.5 rounded-xl border px-3.5 py-2 transition-colors ${
                      isSelected
                        ? "border-brand-teal bg-surface-sage"
                        : "border-border-subtle bg-surface hover:border-brand-teal/50"
                    }`}
                  >
                    <input
                      id={radioId}
                      type="radio"
                      name="preferred_clinic"
                      value={clinic}
                      checked={isSelected}
                      onChange={() =>
                        setValues((prev) => ({
                          ...prev,
                          preferredClinic: clinic,
                        }))
                      }
                      className="h-4 w-4 shrink-0 accent-brand-teal"
                    />
                    <label
                      htmlFor={radioId}
                      className="flex-1 cursor-pointer py-1 text-sm font-medium text-foreground"
                    >
                      {clinic}
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Consultation Language Preference — 2 options */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-foreground">
              Preferred consultation language
            </legend>
            <div className="flex flex-wrap gap-3">
              {(["English", "Tamil"] as const).map((language) => {
                const radioId = `lang-${language.toLowerCase()}`;
                const isSelected = values.preferredLanguage === language;
                return (
                  <div
                    key={language}
                    className={`flex min-h-11 items-center gap-2.5 rounded-xl border px-4 py-1.5 transition-colors ${
                      isSelected
                        ? "border-brand-teal bg-surface-sage"
                        : "border-border-subtle bg-surface hover:border-brand-teal/50"
                    }`}
                  >
                    <input
                      id={radioId}
                      type="radio"
                      name="preferred_language"
                      value={language}
                      checked={isSelected}
                      onChange={() =>
                        setValues((prev) => ({
                          ...prev,
                          preferredLanguage: language,
                        }))
                      }
                      className="h-4 w-4 shrink-0 accent-brand-teal"
                    />
                    <label
                      htmlFor={radioId}
                      className="cursor-pointer py-1 text-sm font-medium text-foreground"
                    >
                      {language === "Tamil" ? (
                        <>
                          Tamil (<span lang="ta">தமிழ்</span>)
                        </>
                      ) : (
                        "English"
                      )}
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Message / Clinical Notes */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="enquiry-notes"
              className="text-sm font-semibold text-foreground"
            >
              Reason for enquiry or referral details{" "}
              <span className="text-brand-rose-dark" aria-hidden="true">
                *
              </span>
            </label>
            <p id="enquiry-notes-hint" className="text-xs text-foreground/70">
              Please mention whether you hold a current GP referral. Do not use
              this form for urgent medical emergencies — in an emergency in
              Australia, dial 000 immediately.
            </p>
            <textarea
              ref={notesRef}
              id="enquiry-notes"
              name="notes"
              rows={4}
              required
              maxLength={1200}
              value={values.notes}
              onChange={(e) => handleTextChange("notes", e.target.value)}
              onBlur={() => handleBlur("notes")}
              aria-invalid={errors.notes ? "true" : undefined}
              aria-describedby={
                errors.notes
                  ? "enquiry-notes-hint enquiry-notes-error"
                  : "enquiry-notes-hint"
              }
              className={`w-full rounded-xl border bg-surface p-3.5 text-base text-foreground transition-colors ${
                errors.notes
                  ? "border-red-600 bg-red-50/40"
                  : "border-[#768884] focus:border-brand-teal-dark"
              }`}
            />
            {errors.notes && (
              <p
                id="enquiry-notes-error"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.notes}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-teal px-7 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-teal-dark transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Prepare Reception Enquiry</span>
          </button>
        </form>
      )}
    </div>
  );
}
