import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

/**
 * /og — Open Graph 1200x630 renderizado com Satori.
 * Composicao editorial "Constelacao do Cuidado" em 2D.
 * Cores brand: sky-600 → mint-600 com acento amber-500.
 */
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #0284c7 0%, #0e7490 60%, #0e7490 100%)",
          color: "white",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {/* Halos / mesh */}
        <div
          style={{
            position: "absolute",
            top: -200,
            left: -150,
            width: 700,
            height: 700,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(186, 230, 253, 0.55) 0%, rgba(186, 230, 253, 0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -250,
            right: -200,
            width: 800,
            height: 800,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(165, 243, 252, 0.4) 0%, rgba(165, 243, 252, 0) 70%)",
            display: "flex",
          }}
        />

        {/* Grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Orbits (decorative) */}
        <div
          style={{
            position: "absolute",
            right: 50,
            top: "50%",
            marginTop: -260,
            width: 520,
            height: 520,
            borderRadius: 9999,
            border: "1px dashed rgba(255,255,255,0.18)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 100,
            top: "50%",
            marginTop: -200,
            width: 400,
            height: 400,
            borderRadius: 9999,
            border: "1px dashed rgba(255,255,255,0.22)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 150,
            top: "50%",
            marginTop: -140,
            width: 280,
            height: 280,
            borderRadius: 9999,
            border: "1px dashed rgba(255,255,255,0.28)",
            display: "flex",
          }}
        />

        {/* Sun central-right (program core) */}
        <div
          style={{
            position: "absolute",
            right: 290,
            top: "50%",
            marginTop: -90,
            width: 180,
            height: 180,
            borderRadius: 9999,
            display: "flex",
            background:
              "radial-gradient(circle at 40% 35%, #ffffff 0%, #7dd3fc 35%, #38bdf8 65%, #0369a1 100%)",
            boxShadow: "0 0 80px 30px rgba(125, 211, 252, 0.45)",
          }}
        />

        {/* Van silhouette */}
        <div
          style={{
            position: "absolute",
            right: 110,
            top: "50%",
            marginTop: -60,
            width: 100,
            height: 60,
            display: "flex",
            background: "linear-gradient(180deg, #0c4a6e 0%, #0b1220 100%)",
            borderRadius: "10px 14px 6px 6px",
          }}
        />

        {/* Children nodes (dotted) */}
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 110,
            width: 24,
            height: 24,
            borderRadius: 9999,
            display: "flex",
            background: "#f59e0b",
            boxShadow: "0 0 24px rgba(245, 158, 11, 0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 540,
            top: 120,
            width: 18,
            height: 18,
            borderRadius: 9999,
            display: "flex",
            background: "#10b981",
            boxShadow: "0 0 18px rgba(16, 185, 129, 0.45)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 70,
            bottom: 110,
            width: 18,
            height: 18,
            borderRadius: 9999,
            display: "flex",
            background: "#06b6d4",
            boxShadow: "0 0 18px rgba(6, 182, 212, 0.45)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 530,
            bottom: 130,
            width: 14,
            height: 14,
            borderRadius: 9999,
            display: "flex",
            background: "#fbbf24",
          }}
        />

        {/* Editorial corner marks */}
        <div
          style={{
            position: "absolute",
            top: 32,
            left: 32,
            width: 28,
            height: 28,
            borderTop: "1.5px solid rgba(255,255,255,0.5)",
            borderLeft: "1.5px solid rgba(255,255,255,0.5)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 32,
            right: 32,
            width: 28,
            height: 28,
            borderTop: "1.5px solid rgba(255,255,255,0.5)",
            borderRight: "1.5px solid rgba(255,255,255,0.5)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: 32,
            width: 28,
            height: 28,
            borderBottom: "1.5px solid rgba(255,255,255,0.5)",
            borderLeft: "1.5px solid rgba(255,255,255,0.5)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 32,
            right: 32,
            width: 28,
            height: 28,
            borderBottom: "1.5px solid rgba(255,255,255,0.5)",
            borderRight: "1.5px solid rgba(255,255,255,0.5)",
            display: "flex",
          }}
        />

        {/* Content (left side) */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 80,
            width: 720,
            height: "100%",
          }}
        >
          {/* Top: badge + URL */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(12px)",
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 9999,
                  background: "#fbbf24",
                  display: "flex",
                }}
              />
              MVP · Sebrae For Startups
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                letterSpacing: "0.02em",
              }}
            >
              sorrisoemmovimento.com.br
            </div>
          </div>

          {/* Middle: title + subtitle */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 76,
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: "-0.025em",
                color: "white",
              }}
            >
              <span>Sorriso em</span>
              <span>
                <span style={{ color: "#fcd34d" }}>Movimento.</span>
              </span>
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 500,
                lineHeight: 1.35,
                color: "rgba(255,255,255,0.85)",
                maxWidth: 580,
                letterSpacing: "-0.01em",
              }}
            >
              Saude bucal que vai ate a escola da crianca. Unidades moveis
              equipadas, coordenacao digital etica, sem custo para a familia.
            </div>
          </div>

          {/* Bottom: trust pills */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              "Biosseguranca CFO + ANVISA",
              "Consentimento digital",
              "Van 100% no territorio escolar",
            ].map((pill) => (
              <div
                key={pill}
                style={{
                  display: "flex",
                  padding: "10px 16px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.92)",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
