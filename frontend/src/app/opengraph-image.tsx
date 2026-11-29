import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const runtime = "nodejs";
export const alt = `${PROFILE.name} | ${PROFILE.headline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(193, 18, 31, 0.35) 0%, transparent 60%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
          padding: "60px",
          border: "2px solid #780000",
        }}
      >
        {/* Monogram Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "80px",
            borderRadius: "20px",
            background: "linear-gradient(135deg, #c1121f, #3d0005)",
            border: "1px solid #e5383b",
            fontSize: "36px",
            fontWeight: "bold",
            color: "#ffffff",
            marginBottom: "24px",
            boxShadow: "0 0 30px rgba(229, 56, 59, 0.4)",
          }}
        >
          KT
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: "64px",
            fontWeight: "900",
            letterSpacing: "-0.02em",
            marginBottom: "12px",
            color: "#f8f9fa",
          }}
        >
          {PROFILE.name}
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: "30px",
            fontWeight: "700",
            color: "#e5383b",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: "14px",
          }}
        >
          {PROFILE.headline}
        </div>

        {/* Subline */}
        <div
          style={{
            fontSize: "20px",
            color: "#adb5bd",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "36px",
          }}
        >
          {PROFILE.subline}
        </div>

        {/* Footer Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "8px 24px",
            borderRadius: "9999px",
            backgroundColor: "#0d0d12",
            border: "1px solid rgba(229, 56, 59, 0.4)",
            fontSize: "16px",
            color: "#dee2e6",
          }}
        >
          <span>{PROFILE.domain}</span>
          <span style={{ color: "#c1121f" }}>•</span>
          <span>Mumbai, India</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
