import { useEffect, useState } from "react";

const capabilities = [
  {
    number: "01",
    title: "Citizen Fraud Shield",
    description: "Screen suspicious messages, links, phone numbers, QR codes, and payment requests.",
  },
  {
    number: "02",
    title: "Network Intelligence",
    description: "Connect accounts, devices, and reported incidents to expose coordinated fraud networks.",
  },
  {
    number: "03",
    title: "Risk Fusion",
    description: "Combine agent signals into explainable risk scores and clear recommended actions.",
  },
];

const colors = {
  ink: "#10221c",
  muted: "#53645e",
  paper: "#f3f1e9",
  panel: "#fffef9",
  green: "#176548",
  orange: "#c75a2b",
  line: "#cbd2ca",
};

export default function App() {
  const [api, setApi] = useState({ state: "checking", data: null });

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/v1/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API health check failed");
        return response.json();
      })
      .then((data) => setApi({ state: "online", data }))
      .catch((error) => {
        if (error.name !== "AbortError") setApi({ state: "offline", data: null });
      });

    return () => controller.abort();
  }, []);

  const online = api.state === "online";

  return (
    <div style={{ minHeight: "100vh", background: colors.paper, color: colors.ink }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; min-width: 320px; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
        button, a { font: inherit; }
        @media (max-width: 760px) {
          .hero-grid, .capability-grid { grid-template-columns: 1fr !important; }
          .hero { padding-top: 64px !important; padding-bottom: 64px !important; }
          .nav-link { display: none; }
          .status-panel { min-height: auto !important; }
        }
      `}</style>

      <header style={{ borderBottom: `1px solid ${colors.line}`, background: colors.panel }}>
        <nav style={{ maxWidth: 1180, margin: "0 auto", padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, fontWeight: 800, letterSpacing: "-0.03em", fontSize: 21 }}>
            <span style={{ width: 31, height: 31, display: "grid", placeItems: "center", borderRadius: 8, color: "white", background: colors.green, fontSize: 14 }}>C</span>
            CoraAI
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <a className="nav-link" href="#capabilities" style={{ color: colors.muted, textDecoration: "none", fontSize: 14, fontWeight: 650 }}>Capabilities</a>
            <a href="/api/docs" target="_blank" rel="noreferrer" style={{ color: colors.green, textDecoration: "none", fontSize: 14, fontWeight: 750, borderBottom: `2px solid ${colors.green}`, paddingBottom: 3 }}>API docs</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" style={{ maxWidth: 1180, margin: "0 auto", padding: "92px 24px 86px" }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(300px, 0.65fr)", alignItems: "center", gap: 72 }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 9, color: colors.green, fontSize: 12, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 22 }}>
                <span style={{ width: 28, height: 2, background: colors.orange }} />
                Digital public safety
              </div>
              <h1 style={{ margin: 0, maxWidth: 720, fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "clamp(48px, 7vw, 84px)", lineHeight: 0.98, letterSpacing: "-0.055em", fontWeight: 500 }}>
                Detect threats before they become losses.
              </h1>
              <p style={{ maxWidth: 610, margin: "30px 0 0", color: colors.muted, fontSize: 18, lineHeight: 1.7 }}>
                CoraAI brings communication analysis, counterfeit detection, graph intelligence, and geospatial signals into one explainable risk platform.
              </p>
            </div>

            <aside className="status-panel" style={{ minHeight: 360, padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between", background: colors.ink, color: "white", borderRadius: 4, boxShadow: "16px 16px 0 #dce9df" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                  <span style={{ color: "#adbbb5", fontSize: 12, fontWeight: 750, letterSpacing: "0.11em", textTransform: "uppercase" }}>Development system</span>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: online ? "#65c78d" : api.state === "checking" ? "#e2b85f" : "#dc765e", boxShadow: online ? "0 0 0 5px rgba(101,199,141,.13)" : "none" }} />
                </div>
                <div style={{ marginTop: 32, fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 36, lineHeight: 1.1 }}>
                  {online ? "All systems operational" : api.state === "checking" ? "Connecting services" : "API unavailable"}
                </div>
              </div>
              <div style={{ borderTop: "1px solid #40514b", paddingTop: 22, display: "grid", gap: 12 }}>
                <StatusRow label="Frontend" value="Vite + React" ready />
                <StatusRow label="Intelligence API" value={online ? api.data.version : "FastAPI"} ready={online} />
                <StatusRow label="Agent modules" value={online ? String(api.data.capabilities.length) : "--"} ready={online} />
              </div>
            </aside>
          </div>
        </section>

        <section id="capabilities" style={{ borderTop: `1px solid ${colors.line}`, background: colors.panel }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", padding: "72px 24px 86px" }}>
            <div style={{ maxWidth: 570, marginBottom: 44 }}>
              <div style={{ color: colors.orange, fontSize: 12, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>One intelligence layer</div>
              <h2 style={{ margin: "12px 0 0", fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.08, fontWeight: 500, letterSpacing: "-0.035em" }}>Built for proactive response.</h2>
            </div>
            <div className="capability-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", borderTop: `1px solid ${colors.line}` }}>
              {capabilities.map((capability) => (
                <article key={capability.number} style={{ padding: "28px 28px 28px 0", borderBottom: `1px solid ${colors.line}`, minHeight: 210 }}>
                  <div style={{ color: colors.orange, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 12 }}>{capability.number}</div>
                  <h3 style={{ margin: "34px 0 12px", fontSize: 19, letterSpacing: "-0.02em" }}>{capability.title}</h3>
                  <p style={{ margin: 0, color: colors.muted, fontSize: 15, lineHeight: 1.65 }}>{capability.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatusRow({ label, value, ready }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, fontSize: 13 }}>
      <span style={{ color: "#adbbb5" }}>{label}</span>
      <span style={{ color: ready ? "white" : "#adbbb5", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>{value}</span>
    </div>
  );
}
