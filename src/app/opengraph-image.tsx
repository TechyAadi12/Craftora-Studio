import { ImageResponse } from "next/og";

export const alt = "Craftora Studio — Website Development, SEO & Business Software Agency";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0F172A 0%, #1E293B 55%, #1E3A8A 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif"
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800
            }}
          >
            C
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              Craftora Studio
            </span>
            <span style={{ fontSize: "14px", color: "#93C5FD", textTransform: "uppercase", letterSpacing: "0.12em" }}>
              Digital Solutions &amp; Creative Technology Agency
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#F8FAFC"
            }}
          >
            Building Digital Experiences That Move Businesses Forward.
          </div>
          <div style={{ fontSize: "24px", color: "#CBD5E1", lineHeight: 1.4 }}>
            Website Development • Technical SEO • Social Media • Custom Business Software
          </div>
        </div>

        {/* Footer Badges */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            {["Next.js & React", "SEO Optimization", "Custom Software"].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  background: "rgba(37, 99, 235, 0.25)",
                  border: "1px solid rgba(147, 197, 253, 0.35)",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#E0F2FE"
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <span style={{ fontSize: "18px", color: "#94A3B8", fontWeight: 600 }}>
            India &amp; Global Markets
          </span>
        </div>
      </div>
    ),
    {
      ...size
    }
  );
}
