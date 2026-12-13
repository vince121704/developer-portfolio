import { useState } from "react";


// ================= GLOBAL STYLES =================
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #060b0f;
    color: #e2ead4;
    font-family: 'Syne', sans-serif;
  }

  @keyframes pulse-dot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.7); }
  }

  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes ticker {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 0 8px rgba(163, 230, 53, 0.3); }
    50% { box-shadow: 0 0 22px rgba(163, 230, 53, 0.7); }
  }

  @keyframes alertBlink {
    0%, 100% { background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.5); }
    50% { background: rgba(239,68,68,0.3); border-color: rgba(239,68,68,0.9); }
  }

  .node-card {
    animation: fadeUp 0.5s ease both;
  }
  .node-card:nth-child(1) { animation-delay: 0.05s; }
  .node-card:nth-child(2) { animation-delay: 0.15s; }
  .node-card:nth-child(3) { animation-delay: 0.25s; }
  .node-card:nth-child(4) { animation-delay: 0.35s; }

  .sensor-bar-fill {
    transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  }
`;

// ================= COMPASS ICON =================
const CompassIcon = ({ node }) => {
  const dirs = { NORTH: "N", SOUTH: "S", EAST: "E", WEST: "W" };
  return (
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      border: "2px solid rgba(163,230,53,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(163,230,53,0.08)",
      fontFamily: "'Space Mono', monospace",
      fontSize: 13, fontWeight: 700, color: "#a3e635",
      letterSpacing: 0,
    }}>
      {dirs[node] || "?"}
    </div>
  );
};

// ================= SENSOR BAR =================
const SensorBar = ({ label, value, max, unit, color, icon }) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, opacity: 0.5, textTransform: "uppercase" }}>
          {icon} {label}
        </span>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color }}>
          {value ?? "—"}<span style={{ fontSize: 11, opacity: 0.6, marginLeft: 2 }}>{unit}</span>
        </span>
      </div>
      <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
        <div
          className="sensor-bar-fill"
          style={{
            height: "100%",
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            borderRadius: 4,
            boxShadow: `0 0 8px ${color}66`,
          }}
        />
      </div>
    </div>
  );
};

// ================= NODE CARD =================
const NodeCard = ({ title, node, data }) => {
  const isHot = data?.temperature > 35;
  const isOffline = !data;

  const cardBorder = isHot
    ? "1px solid rgba(239,68,68,0.5)"
    : isOffline
      ? "1px solid rgba(255,255,255,0.06)"
      : "1px solid rgba(163,230,53,0.2)";

  return (
    <div
      className="node-card"
      style={{
        background: "linear-gradient(145deg, rgba(15,25,20,0.95), rgba(8,14,10,0.98))",
        border: cardBorder,
        borderRadius: 20,
        padding: 24,
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.3s",
        animation: isHot ? "glowPulse 2s ease-in-out infinite" : undefined,
      }}
    >
      {/* Corner accent */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 80, height: 80,
        background: isOffline ? "transparent" : "radial-gradient(circle at top right, rgba(163,230,53,0.07), transparent 70%)",
        borderRadius: "0 20px 0 0",
      }} />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <CompassIcon node={node} />
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, opacity: 0.4, fontFamily: "'Space Mono', monospace", textTransform: "uppercase" }}>
              Node
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: 1 }}>
              {title}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{
            width: 7, height: 7, borderRadius: "50%",
            background: isOffline ? "#475569" : "#a3e635",
            animation: isOffline ? "none" : "pulse-dot 1.6s ease-in-out infinite",
            boxShadow: isOffline ? "none" : "0 0 8px #a3e635",
          }} />
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10, letterSpacing: 2,
            color: isOffline ? "#475569" : "#a3e635",
          }}>
            {isOffline ? "OFFLINE" : "SAMPLE"}
          </span>
        </div>
      </div>

      {/* Alert */}
      {isHot && (
        <div style={{
          animation: "alertBlink 1.2s ease-in-out infinite",
          border: "1px solid",
          borderRadius: 10,
          padding: "8px 14px",
          marginBottom: 18,
          display: "flex", alignItems: "center", gap: 8,
          fontFamily: "'Space Mono', monospace",
          fontSize: 11, letterSpacing: 1,
          color: "#fca5a5",
          fontWeight: 700,
        }}>
          <span style={{ fontSize: 14 }}>⚠</span>
          HIGH TEMPERATURE ALERT
        </div>
      )}

      {/* Sensor bars */}
      {data ? (
        <>
          <SensorBar
            label="Temperature"
            value={data.temperature ?? 0}
            max={60}
            unit="°C"
            icon="🌡"
            color={data.temperature > 30 ? "#f87171" : "#60a5fa"}
          />
          <SensorBar
            label="Humidity"
            value={data.humidity ?? 0}
            max={100}
            unit="%"
            icon="💧"
            color={data.humidity < 30 ? "#fbbf24" : "#34d399"}
          />
          <SensorBar
            label="Light"
            value={data.brightness ?? 0}
            max={1024}
            unit="lx"
            icon="☀"
            color="#facc15"
          />

          {/* Timestamp */}
          <div style={{
            marginTop: 18,
            paddingTop: 14,
            borderTop: "1px solid rgba(255,255,255,0.05)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, opacity: 0.35, letterSpacing: 1 }}>
              SAMPLE TIME
            </span>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, opacity: 0.55 }}>
              Sample snapshot
            </span>
          </div>
        </>
      ) : (
        <div style={{
          padding: "30px 0",
          textAlign: "center",
          fontFamily: "'Space Mono', monospace",
          fontSize: 12,
          opacity: 0.3,
          letterSpacing: 2,
        }}>
          — AWAITING DATA —
        </div>
      )}
    </div>
  );
};

// ================= TICKER =================
const Ticker = ({ nodes }) => {
  const items = Object.entries(nodes)
    .filter(([, d]) => d)
    .flatMap(([n, d]) => [
      `${n} TEMP ${d.temperature}°C`,
      `${n} HUM ${d.humidity}%`,
      `${n} LIGHT ${d.brightness}lx`,
    ]);

  if (!items.length) return null;

  const repeated = [...items, ...items].join("   ·   ");

  return (
    <div style={{
      overflow: "hidden",
      borderTop: "1px solid rgba(163,230,53,0.15)",
      borderBottom: "1px solid rgba(163,230,53,0.15)",
      padding: "8px 0",
      marginBottom: 36,
      background: "rgba(163,230,53,0.03)",
    }}>
      <div style={{
        display: "inline-block",
        whiteSpace: "nowrap",
        fontFamily: "'Space Mono', monospace",
        fontSize: 11,
        letterSpacing: 2,
        color: "#a3e635",
        opacity: 0.7,
        animation: "ticker 30s linear infinite",
      }}>
        {repeated}
      </div>
    </div>
  );
};

// ================= APP =================
function App() {

  const [scenario, setScenario] = useState('Normal day');
  const presets = {
    'Normal day': [[28.4, 68, 720], [29.1, 65, 810], [27.8, 72, 640], [28.9, 67, 760]],
    'Hot afternoon': [[36.8, 42, 980], [38.2, 38, 1020], [34.5, 48, 890], [37.1, 40, 950]],
    'Dry conditions': [[31.2, 24, 850], [30.8, 22, 790], [29.6, 28, 710], [32.1, 19, 920]],
  };
  const nodes = Object.fromEntries(['NORTH', 'SOUTH', 'EAST', 'WEST'].map((node, index) => {
    const [temperature, humidity, brightness] = presets[scenario][index];
    return [node, {temperature, humidity, brightness, created_at: '2026-01-01T06:00:00Z'}];
  }));
  const status = 'showcase';
  const liveCount = Object.values(nodes).filter(Boolean).length;

  return (
    <>
      <style>{globalStyles}</style>

      <div style={{
        minHeight: "100vh",
        padding: "32px 28px 48px",
        fontFamily: "'Syne', sans-serif",
        background: "#060b0f",
        color: "#e2ead4",
        position: "relative",
      }}>

        {/* Subtle scan line effect */}
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
          pointerEvents: "none", zIndex: 0,
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto" }}>

          {/* ── HEADER ── */}
          <header style={{ marginBottom: 36 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>

              {/* Logo + Title */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: "linear-gradient(135deg, #a3e635, #4ade80)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26, boxShadow: "0 0 24px rgba(163,230,53,0.35)",
                }}>
                  🌾
                </div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 0.5, lineHeight: 1.1 }}>
                    ByteMe Smart Farm
                  </div>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10, letterSpacing: 3, opacity: 0.4, marginTop: 3,
                    textTransform: "uppercase",
                  }}>
                    Multi-Node Monitoring - Showcase
                  </div>
                </div>
              </div>

              {/* Status pills */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 7,
                  background: status === "live" ? "rgba(163,230,53,0.1)" : "rgba(245,158,11,0.1)",
                  border: `1px solid ${status === "live" ? "rgba(163,230,53,0.3)" : "rgba(245,158,11,0.3)"}`,
                  borderRadius: 30, padding: "6px 14px",
                }}>
                  <div style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: status === "live" ? "#a3e635" : "#f59e0b",
                    animation: "pulse-dot 1.6s ease-in-out infinite",
                    boxShadow: `0 0 8px ${status === "live" ? "#a3e635" : "#f59e0b"}`,
                  }} />
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11, letterSpacing: 2,
                    color: status === "live" ? "#a3e635" : "#f59e0b",
                    fontWeight: 700,
                  }}>
                    {status.toUpperCase()}
                  </span>
                </div>

                <div style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 30, padding: "6px 14px",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11, letterSpacing: 1,
                  opacity: 0.6,
                }}>
                  {liveCount}/4 NODES
                </div>
              </div>
            </div>

            {/* Divider */}
            <div style={{
              marginTop: 24,
              height: 1,
              background: "linear-gradient(90deg, rgba(163,230,53,0.4), rgba(163,230,53,0.05) 60%, transparent)",
            }} />
          </header>

          <section aria-label="Showcase controls" style={{padding:20, marginBottom:24, border:'1px solid #476025', borderRadius:12, background:'#111d10'}}>
            <a href={import.meta.env.BASE_URL} style={{color:'#a3e635'}}>← Back to portfolio</a>
            <h1 style={{fontSize:20, margin:'16px 0 10px'}}>Dashboard showcase</h1>
            <p style={{lineHeight:1.7, marginBottom:16}}>Sample readings only - these are not measurements from real sensors. Choose a scenario to see how the dashboard responds.</p>
            <div style={{display:'flex',flexWrap:'wrap',gap:10}}>
              {Object.keys(presets).map(name => <button key={name} aria-pressed={scenario === name} onClick={() => setScenario(name)} style={{padding:'12px 16px',border:'1px solid #a3e635',borderRadius:8,cursor:'pointer',background:scenario === name ? '#a3e635' : '#142317',color:scenario === name ? '#142317' : '#e2ead4',font:'inherit'}}>{name}</button>)}
            </div>
          </section>
          {/* ── TICKER ── */}
          <Ticker nodes={nodes} />

          {/* ── GRID ── */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: 20,
          }}>
            <NodeCard title="NORTH" node="NORTH" data={nodes.NORTH} />
            <NodeCard title="SOUTH" node="SOUTH" data={nodes.SOUTH} />
            <NodeCard title="EAST" node="EAST" data={nodes.EAST} />
            <NodeCard title="WEST" node="WEST" data={nodes.WEST} />
          </div>

          {/* ── FOOTER ── */}
          <footer style={{
            marginTop: 48,
            paddingTop: 20,
            borderTop: "1px solid rgba(255,255,255,0.05)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: 8,
          }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, opacity: 0.25, letterSpacing: 2 }}>
              BYTEME SMART FARM © {new Date().getFullYear()}
            </span>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, opacity: 0.25, letterSpacing: 1 }}>
              SAMPLE DATA - NO LIVE SENSOR CONNECTION
            </span>
          </footer>

        </div>
      </div>
    </>
  );
}

export default App;

