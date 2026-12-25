import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Trivex — Websites, Local SEO, Ads & Monthly Care";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(join(process.cwd(), "public", "logo.png"));
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          borderTop: "10px solid #1D5FD1",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48, flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 660 }}>
            <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.1, color: "#0D152D" }}>
              Get your business online, found on Google and earning more
            </div>
            <div style={{ marginTop: 22, fontSize: 24, lineHeight: 1.45, color: "#475569" }}>
              Websites, online stores, local search, paid ads, ad income &amp; monthly care.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#EDF2F9",
              border: "1px solid #D8E1EE",
              borderRadius: 12,
              padding: "36px 40px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoDataUri} alt="Trivex" width={300} height={243} style={{ objectFit: "contain" }} />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #D8E1EE",
            paddingTop: 20,
            fontSize: 20,
            color: "#0D152D",
            fontWeight: 600,
          }}
        >
          <span>Trivex</span>
          <span style={{ color: "#1D5FD1" }}>Websites · SEO · Ads · Care</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
