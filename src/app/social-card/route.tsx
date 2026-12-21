import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", position: "relative",
      flexDirection: "column", justifyContent: "space-between", padding: "72px 82px",
      background: "linear-gradient(140deg, #102c52, #123e73 62%, #2563eb)", color: "white",
    }}>
      <div style={{ position: "absolute", border: "2px solid #8dc4ee", width: 520, height: 520, borderRadius: 260, right: -160, top: -145, opacity: 0.4 }} />
      <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>hospelia.co</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, lineHeight: 1.03, letterSpacing: -3 }}>
        <span>Apartamentos amoblados</span>
        <span>en Cali</span>
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#daeaff" }}>Alojamientos verificados y listos para habitar</div>
    </div>,
    { width: 1200, height: 630 }
  );
}
