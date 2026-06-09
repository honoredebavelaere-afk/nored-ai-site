import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Honoré Debavelaere — Automatisation IA pour courtiers en assurance et en prêt";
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
          background: "#18181B",
          color: "#FFFFFF",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "22px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#7C8DF0",
            fontWeight: 700,
          }}
        >
          <span>Honoré Debavelaere</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          <div
            style={{
              fontSize: "84px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            J&apos;automatise les tâches
          </div>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#7C8DF0",
            }}
          >
            répétitives des courtiers.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: "24px",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <div>Assurance et prêt · Déployé en 5 à 10 jours</div>
          <div>noredai.digital</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
