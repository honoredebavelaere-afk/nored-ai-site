import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "NORED AI — Libérez 2h par jour grâce à l'IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(160deg, #08091A 0%, #0C1240 60%, #162080 100%)",
          color: "#FFFFFF",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "20px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#4B72E8",
            fontWeight: 600,
          }}
        >
          <span>NORED AI</span>
          <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
          <span style={{ color: "rgba(255,255,255,0.6)" }}>Édition 2026</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div
            style={{
              fontSize: "112px",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            Libérez 2 heures
          </div>
          <div
            style={{
              fontSize: "112px",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              color: "#4B72E8",
              fontStyle: "italic",
            }}
          >
            par jour.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: "22px",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <div>Agence d&apos;automatisation IA pour PME</div>
          <div>noredai.digital</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
