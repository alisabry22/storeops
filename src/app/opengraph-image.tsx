import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "StoreOps — Reprice 175 countries without breaking live subscriptions. Verified global pricing and metadata for App Store Connect and Google Play.";

/** Social share card (X, iMessage, Slack, LinkedIn). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 76,
          background:
            "radial-gradient(760px 380px at 24% 0%, rgba(16,185,129,0.22), transparent), #09090b",
          color: "#fafafa",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#18181b",
                borderRadius: 14,
                border: "2px solid rgba(16,185,129,0.55)",
                fontSize: 32,
                fontWeight: 800,
                color: "#34d399",
              }}
            >
              S
            </div>
            <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>
              Store<span style={{ color: "#34d399" }}>Ops</span>
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(52,211,153,0.35)",
              background: "rgba(6,78,59,0.35)",
              fontSize: 22,
              fontWeight: 600,
              color: "#6ee7b7",
            }}
          >
            App Store Connect + Google Play
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            style={{
              fontSize: 70,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: -2.4,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Reprice 175 countries.</span>
            <span style={{ color: "#34d399" }}>Never break live subscriptions.</span>
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 27,
              color: "#a1a1aa",
              display: "flex",
            }}
          >
            Both consoles have no diff preview, no safety cap, and no undo. StoreOps does.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: 26,
            fontSize: 23,
            color: "#d4d4d8",
          }}
        >
          <span>Monthly + Yearly sync</span>
          <span style={{ color: "#3f3f46" }}>·</span>
          <span>Movement caps</span>
          <span style={{ color: "#3f3f46" }}>·</span>
          <span>Pre-write snapshots</span>
          <span style={{ color: "#3f3f46" }}>·</span>
          <span style={{ color: "#34d399", fontWeight: 600 }}>storeops.dev</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
