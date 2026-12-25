import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
export const alt = "Trivex — Websites, Local SEO, Ads & Monthly Care";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";
export default async function OpenGraphImage() {
    const logoBuffer = await readFile(join(process.cwd(), "public", "logo.png"));
    const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;
    return new ImageResponse((<div style={{
            width: "100%",
            height: "100%",
            background: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 72px",
            position: "relative",
        }}>
        {/* Top spectrum edge */}
        <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            background: "linear-gradient(120deg, #0EF3F8, #337EF2 25%, #941BFF 55%, #FE517C 78%, #FF9E52)",
        }}/>

        <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 48,
            flex: 1,
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 660,
        }}>
            <div style={{
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.08,
            color: "#0D152D",
            letterSpacing: "-0.02em",
        }}>
              Get your business online, found on Google and earning more
            </div>
            <div style={{
            marginTop: 22,
            fontSize: 24,
            lineHeight: 1.45,
            color: "#475569",
        }}>
              Custom websites, local SEO, paid ads, ad monetization &amp; monthly
              care.
            </div>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#F6F9FC",
            border: "1px solid rgba(13, 21, 45, 0.1)",
            padding: "40px 44px",
        }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoDataUri} alt="Trivex" width={320} height={259} style={{ objectFit: "contain" }}/>
          </div>
        </div>

        <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(13, 21, 45, 0.12)",
            paddingTop: 20,
            fontSize: 20,
            color: "#0D152D",
            fontWeight: 600,
        }}>
          <span>Trivex Web Services</span>
          <span style={{ color: "#1D5FD1" }}>
            Websites · SEO · Ads · Care
          </span>
        </div>
      </div>), {
        ...size,
    });
}
