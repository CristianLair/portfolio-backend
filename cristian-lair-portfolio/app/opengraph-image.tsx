import { ImageResponse } from "next/og";

export const alt = "Cristian Lair — Senior Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px",
          background: "#070b14",
          color: "#e6edf7",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -240,
            left: 320,
            width: 720,
            height: 480,
            borderRadius: 9999,
            background: "rgba(56, 189, 248, 0.18)",
            filter: "blur(120px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            bottom: -120,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(129, 140, 248, 0.2)",
            filter: "blur(110px)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg, #38bdf8, #818cf8)",
              color: "#070b14",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            CL
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: "#94a3b8" }}>
            Cristian Lair
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 500, color: "#38bdf8" }}>
            Senior Software Engineer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            Backend · Go · Node.js · Python
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#94a3b8", lineHeight: 1.4 }}>
            Microservicios, integraciones financieras e ingeniería asistida por IA.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Go", "Node.js", "Python", "Microservicios", "AI-Assisted Engineering"].map(tag => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 12,
                border: "1px solid #1e293b",
                background: "#0d1626",
                color: "#94a3b8",
                fontSize: 22,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
