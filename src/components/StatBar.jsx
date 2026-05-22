export default function StatBar({ label, value, max = 10 }) {
  const v = Number.isFinite(value) ? value : 0;
  const pct = Math.max(0, Math.min(100, (v / max) * 100));

  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <span style={{ fontWeight: 600 }}>{label}</span>
        <span style={{ opacity: 0.75 }}>{v}/{max}</span>
      </div>

      <div style={{ height: 10, background: "rgba(255,255,255,0.10)", borderRadius: 999, marginTop: 6 }}>
        <div
          style={{
            height: 10,
            width: `${pct}%`,
            background: "rgba(255,255,255,0.75)",
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
}
