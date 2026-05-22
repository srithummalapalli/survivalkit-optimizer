export default function CoverageRadar({
  scores,
  max = 10,
  size = 220,
  label = "Coverage Radar",
}) {
  const keys = ["warmth", "water", "shelter", "fire", "medical", "navigation"];
  const labels = {
    warmth: "Warmth",
    water: "Water",
    shelter: "Shelter",
    fire: "Fire",
    medical: "Medical",
    navigation: "Nav",
  };

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.36;

  // Convert score -> point on circle
  function pointFor(i, value, rScale = 1) {
    const angle = (Math.PI * 2 * i) / keys.length - Math.PI / 2;
    const pct = Math.max(0, Math.min(1, (value ?? 0) / max));
    const r = radius * pct * rScale;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  }

  // Polygon points
  const poly = keys
    .map((k, i) => pointFor(i, scores?.[k] ?? 0))
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");

  // Rings for reference (20/40/60/80/100%)
  const rings = [0.2, 0.4, 0.6, 0.8, 1.0].map((s, idx) => {
    const ring = keys
      .map((_, i) => pointFor(i, max, s))
      .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");
    return (
      <polygon
        key={idx}
        points={ring}
        fill="none"
        stroke="rgba(255,255,255,0.12)"
      />
    );
  });

  // Axis lines + axis labels
  const axes = keys.map((k, i) => {
    const [x2, y2] = pointFor(i, max, 1.05);
    const [lx, ly] = pointFor(i, max, 1.18);

    return (
      <g key={k}>
        <line
          x1={cx}
          y1={cy}
          x2={x2}
          y2={y2}
          stroke="rgba(255,255,255,0.18)"
        />
        <text
          x={lx}
          y={ly}
          fill="rgba(255,255,255,0.75)"
          fontSize="12"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {labels[k]}
        </text>
      </g>
    );
  });

  return (
    <div style={panel}>
      <div style={{ fontWeight: 800, marginBottom: 10 }}>{label}</div>

      <svg width={size} height={size} style={{ display: "block" }}>
        {rings}
        {axes}

        {/* Filled polygon */}
        <polygon
          points={poly}
          fill="rgba(255,255,255,0.18)"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="2"
        />

        {/* Center dot */}
        <circle cx={cx} cy={cy} r="3" fill="rgba(255,255,255,0.8)" />
      </svg>

      <div style={{ opacity: 0.75, fontSize: 12, marginTop: 8 }}>
        Scale: 0–{max} per category
      </div>
    </div>
  );
}

const panel = {
  border: "1px solid #444",
  borderRadius: 14,
  padding: 14,
  background: "rgba(255,255,255,0.03)",
};
