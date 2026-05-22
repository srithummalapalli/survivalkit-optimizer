import StatBar from "./StatBar";
import CoverageRadar from "./CoverageRadar";

function riskLabel(score) {
  if (score <= 10) return { text: "Low risk", bg: "#123d2a", border: "#1f6f4a" };
  if (score <= 20) return { text: "Medium risk", bg: "#3a2a10", border: "#a9741a" };
  return { text: "High risk", bg: "#3a1010", border: "#b93a3a" };
}

function money(n) {
  // handles integers + decimals safely
  return typeof n === "number" ? n.toFixed(2).replace(/\.00$/, "") : n;
}

export default function ResultSummary({ result }) {
  if (!result) {
    return (
      <div style={panelStyle}>
        <h2 style={{ marginTop: 0 }}>Optimized Loadout</h2>
        <div style={{ opacity: 0.7 }}>
          Set your trip constraints, then click <b>Optimize</b>.
        </div>
      </div>
    );
  }

  const risk = riskLabel(result.riskScore ?? 0);

  return (
    <div style={panelStyle}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <h2 style={{ marginTop: 0, marginBottom: 0 }}>Optimized Loadout</h2>

        <div
          style={{
            padding: "6px 10px",
            borderRadius: 999,
            background: risk.bg,
            border: `1px solid ${risk.border}`,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
          title="Lower is safer. This combines missing coverage + constraint tradeoffs."
        >
          {risk.text} • {result.riskScore}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 12 }}>
        <div style={cardStyle}>
          <div style={cardLabel}>Total Weight</div>
          <div style={cardValue}>{result.totalWeightG} g</div>
        </div>
        <div style={cardStyle}>
          <div style={cardLabel}>Total Cost</div>
          <div style={cardValue}>${money(result.totalCost)}</div>
        </div>
        <div style={cardStyle}>
          <div style={cardLabel}>Items</div>
          <div style={cardValue}>{result.items?.length ?? 0}</div>
        </div>
      </div>

      {result.warnings?.length > 0 && (
        <div style={warningBox}>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>Warnings</div>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {result.warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      {result.explanations?.length > 0 && (
        <div style={{
          marginTop: 12,
          padding: 12,
          borderRadius: 12,
          border: "1px solid #4a4a6a",
          background: "rgba(120,120,255,0.08)",
        }}>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>Why these items?</div>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {result.explanations.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <h3 style={{ marginTop: 16, marginBottom: 8 }}>Coverage</h3>

      <CoverageRadar
        scores={{
          warmth: result.warmth,
          water: result.water,
          shelter: result.shelter,
          fire: result.fire,
          medical: result.medical,
          navigation: result.navigation,
        }}
      />

      <StatBar label="Warmth" value={result.warmth ?? 0} />
      <StatBar label="Water" value={result.water ?? 0} />
      <StatBar label="Shelter" value={result.shelter ?? 0} />
      <StatBar label="Fire" value={result.fire ?? 0} />
      <StatBar label="Medical" value={result.medical ?? 0} />
      <StatBar label="Navigation" value={result.navigation ?? 0} />
    </div>
  );
}

const panelStyle = {
  border: "1px solid #444",
  borderRadius: 14,
  padding: 16,
  background: "rgba(255,255,255,0.03)",
};

const cardStyle = {
  border: "1px solid #3a3a3a",
  borderRadius: 12,
  padding: 12,
  background: "rgba(255,255,255,0.02)",
};

const cardLabel = { opacity: 0.75, fontSize: 13 };
const cardValue = { fontSize: 22, fontWeight: 800, marginTop: 4 };

const warningBox = {
  marginTop: 12,
  padding: 12,
  borderRadius: 12,
  border: "1px solid #b93a3a",
  background: "rgba(185, 58, 58, 0.12)",
};
