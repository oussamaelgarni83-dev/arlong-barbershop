import { ImageResponse } from "next/og";

// Image metadata
export const alt = "ARLONG BARBERSHOP, Marseille";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Site theme colors (see app/globals.css)
const background = "#09090b"; // zinc-950
const amber = "#fbbf24"; // amber-400

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background,
          border: `12px solid ${amber}`,
          padding: 80,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            textAlign: "center",
            whiteSpace: "nowrap",
            fontSize: 80,
            fontWeight: 900,
            color: amber,
            letterSpacing: 8,
            // Balance the trailing letter-spacing so the text is optically centred
            paddingLeft: 8,
          }}
        >
          ARLONG BARBERSHOP
        </div>
        <div
          style={{
            display: "flex",
            width: 160,
            height: 4,
            background: amber,
            margin: "32px 0",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 44,
            fontWeight: 600,
            color: amber,
            letterSpacing: 16,
            paddingLeft: 16,
            textTransform: "uppercase",
          }}
        >
          Marseille
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
