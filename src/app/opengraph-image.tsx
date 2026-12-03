import { ImageResponse } from "next/og";

export const contentType = "image/png";
export const alt = "VethanCon Technologies — Innovating Technology. Connecting Possibilities. Transforming Lives";
export const size = { width: 1200, height: 630 };
export const revalidate = 86400;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #081634 0%, #0A1E4A 50%, #0C2555 100%)",
          padding: "80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "80px",
            right: "80px",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(18,196,206,0.25) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-60px",
            right: "200px",
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(8,127,232,0.3) 0%, transparent 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #087FE8, #12C4CE)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                color: "white",
                fontSize: "24px",
                fontWeight: "800",
                fontFamily: "sans-serif",
              }}
            >
              V
            </span>
          </div>
          <span
            style={{
              color: "white",
              fontSize: "28px",
              fontWeight: "700",
              fontFamily: "sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            VethanCon Technologies
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "900px",
          }}
        >
          <h1
            style={{
              color: "white",
              fontSize: "58px",
              fontWeight: "800",
              fontFamily: "sans-serif",
              lineHeight: "1.1",
              letterSpacing: "-0.03em",
              margin: "0",
            }}
          >
            Engineering Digital Possibilities{"\n"}for a Smarter World.
          </h1>
          <p
            style={{
              color: "#12C4CE",
              fontSize: "22px",
              fontWeight: "500",
              fontFamily: "sans-serif",
              margin: "0",
              lineHeight: "1.4",
            }}
          >
            Enterprise · Fintech · Digital Trust · Marketplaces
          </p>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "60px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "120px",
              height: "3px",
              background: "linear-gradient(to right, #087FE8, #12C4CE)",
              borderRadius: "2px",
            }}
          />
          <span
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "16px",
              fontFamily: "sans-serif",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            vethancon.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}