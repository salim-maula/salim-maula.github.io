import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, stats } from "@/data/profile";

/* Required by `output: "export"` (GitHub Pages): tells Next this route is a
   build-time PNG, not an on-demand one. Harmless in the server build too. */
export const dynamic = "force-static";

export const alt = profile.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Shipped in-repo so the build never depends on a font CDN being reachable. */
const spaceGrotesk = readFileSync(join(process.cwd(), "src/assets/SpaceGrotesk-Medium.ttf"));

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1e1f22",
          padding: "64px 72px",
          fontFamily: "Space Grotesk",
          color: "#f4f6f8",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#8b8d91", letterSpacing: "0.14em" }}>
          <div style={{ display: "flex" }}>SALIM<span style={{ color: "#589df6" }}>.</span>DEV</div>
          <div style={{ display: "flex" }}>{profile.specialty.toUpperCase()}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 0.96, letterSpacing: "-0.035em" }}>
            Mobile engineer building
          </div>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 0.96, letterSpacing: "-0.035em" }}>
            apps that survive <span style={{ color: "#6aab73", marginLeft: 22 }}>production.</span>
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 30, color: "#8b8d91" }}>
            {profile.name} — {profile.role}, {profile.location}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #323438",
            paddingTop: 28,
            fontSize: 24,
            color: "#8b8d91",
          }}
        >
          {stats.slice(0, 3).map((stat) => (
            <div key={stat.label} style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
              <span style={{ color: "#dfe1e5", fontSize: 40 }}>{stat.value}</span>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Space Grotesk", data: spaceGrotesk, style: "normal", weight: 500 }],
    },
  );
}
