import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0A0A0A",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "#FFC107",
              color: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            OJ
          </div>
          <div style={{ fontSize: 22, color: "rgba(255,255,255,0.5)" }}>
            obilo.dev
          </div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1, display: "flex" }}>
          {site.name}
        </div>
        <div
          style={{
            fontSize: 32,
            marginTop: 24,
            color: "#FFC107",
            fontWeight: 600,
            display: "flex",
          }}
        >
          {site.role} & Creative Developer
        </div>
      </div>
    ),
    size
  );
}
