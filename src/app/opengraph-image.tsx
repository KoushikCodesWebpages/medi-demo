import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PRACTICE_INFO } from "@/data/practiceData";

export const alt =
  "Dr. Hari Adoni (MBBS, FRACP) — Specialist Respiratory & Sleep Physician | Western Respiratory & Sleep, Perth WA";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const publicDir = path.join(process.cwd(), "public");
  const [logoBuffer, doctorBuffer] = await Promise.all([
    readFile(path.join(publicDir, "images", "logo.png")),
    readFile(path.join(publicDir, "images", "dr-hari-adoni.png")),
  ]);

  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;
  const doctorSrc = `data:image/png;base64,${doctorBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #FAF9F6 0%, #EDF4F2 60%, #E1ECE9 100%)",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top Accent Strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "12px",
            display: "flex",
            background: "linear-gradient(90deg, #326853 0%, #3A6B61 65%, #D3B4A7 100%)",
          }}
        />

        {/* Decorative Soft Circle Behind Portrait */}
        <div
          style={{
            position: "absolute",
            right: "-60px",
            bottom: "-80px",
            width: "520px",
            height: "520px",
            borderRadius: "260px",
            background: "rgba(50, 104, 83, 0.10)",
            display: "flex",
          }}
        />

        {/* Left Column: Brand, Physician Details, Clinics & Contact */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "54px 40px 48px 64px",
            width: "760px",
            height: "100%",
          }}
        >
          {/* Header Row with Official Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "74px",
                height: "74px",
                borderRadius: "18px",
                background: "#FFFFFF",
                border: "2px solid #D5E2DE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "8px",
                boxShadow: "0 4px 14px rgba(28, 42, 39, 0.06)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt=""
                width={58}
                height={58}
                style={{ objectFit: "contain" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#326853",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {PRACTICE_INFO.groupName}
              </span>
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "#556964",
                  marginTop: "2px",
                }}
              >
                {PRACTICE_INFO.entityName} &bull; {PRACTICE_INFO.tagline}
              </span>
            </div>
          </div>

          {/* Main Physician Title & Specialties */}
          <div style={{ display: "flex", flexDirection: "column", marginTop: "8px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "14px",
              }}
            >
              <span
                style={{
                  fontSize: "58px",
                  fontWeight: 800,
                  color: "#1C2A27",
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                }}
              >
                {PRACTICE_INFO.formalName}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "10px",
              }}
            >
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#326853",
                }}
              >
                {PRACTICE_INFO.specialtyTitle}
              </span>
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#254A42",
                  background: "#FFFFFF",
                  border: "1.5px solid #C5D8D3",
                  padding: "4px 12px",
                  borderRadius: "999px",
                }}
              >
                MBBS, FRACP
              </span>
            </div>

            <p
              style={{
                fontSize: "20px",
                color: "#3E504C",
                lineHeight: 1.45,
                marginTop: "16px",
                marginBottom: 0,
              }}
            >
              Respiratory &amp; Sleep Medicine &bull; Asthma, COPD, ILD, Sleep Apnoea, CPAP, Bronchoscopy &amp; EBUS
            </p>

            {/* Location Pills */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "20px",
              }}
            >
              {[
                "Joondalup",
                "Marangaroo",
                "Canning Vale",
                "Joondalup Health Campus",
              ].map((loc) => (
                <span
                  key={loc}
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#254A42",
                    background: "rgba(255, 255, 255, 0.88)",
                    border: "1px solid #C8DAD5",
                    borderRadius: "10px",
                    padding: "6px 14px",
                  }}
                >
                  {loc}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Contact Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#254A42",
              color: "#FFFFFF",
              padding: "14px 22px",
              borderRadius: "16px",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            <span>{PRACTICE_INFO.preferredDomainDisplay}</span>
            <span style={{ color: "#D6B5AC" }}>&bull;</span>
            <span>T {PRACTICE_INFO.phoneDisplay}</span>
            <span style={{ color: "#D6B5AC" }}>&bull;</span>
            <span>EDI: {PRACTICE_INFO.healthlinkEdi}</span>
          </div>
        </div>

        {/* Right Column: Dr. Hari Adoni Portrait */}
        <div
          style={{
            width: "420px",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "center",
            paddingRight: "36px",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "364px",
              height: "520px",
              borderTopLeftRadius: "180px",
              borderTopRightRadius: "180px",
              background: "linear-gradient(180deg, #FFFFFF 0%, #F3ECE9 100%)",
              border: "3px solid #D5E2DE",
              borderBottom: "none",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              overflow: "hidden",
              boxShadow: "0 -8px 30px rgba(28, 42, 39, 0.08)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={doctorSrc}
              alt="Dr. Hari Adoni"
              width={360}
              height={449}
              style={{
                objectFit: "contain",
                objectPosition: "bottom center",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
