import { ImageResponse } from "next/og";

import { profile } from "@/data/profile";

// Generated once at build time so the route also works under `output: "export"`.
export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#09090B",
        padding: "72px",
        color: "#F4F4F5",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            background: "#4C8DFF",
            display: "flex",
          }}
        />
        <div style={{ fontSize: 22, letterSpacing: 4, color: "#A1A1AA" }}>
          {profile.heroLabel.toUpperCase()}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            fontSize: 68,
            lineHeight: 1.1,
            letterSpacing: -2,
            maxWidth: 940,
          }}
        >
          {profile.heroHeadline}
        </div>
        <div style={{ fontSize: 27, color: "#A1A1AA", maxWidth: 880 }}>
          {profile.positioning}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.10)",
          paddingTop: 28,
          fontSize: 24,
          color: "#71717A",
        }}
      >
        <div style={{ display: "flex", color: "#F4F4F5" }}>{profile.name}</div>
        <div style={{ display: "flex" }}>{profile.location}</div>
      </div>
    </div>,
    size,
  );
}
