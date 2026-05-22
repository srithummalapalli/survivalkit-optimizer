export default function TripForm({ value, onChange, onOptimize, disabled }) {
  const set = (k) => (e) => onChange({ ...value, [k]: k === "environment" ? e.target.value : Number(e.target.value) });

  const PRESETS = {
    ultralight: {
      maxWeightG: 450,
      maxBudget: 100,
      tempLowF: 35,
      durationDays: 1,
      environment: "forest",
    },
    balanced: {
      maxWeightG: 700,
      maxBudget: 150,
      tempLowF: 25,
      durationDays: 2,
      environment: "mountain",
    },
    safety: {
      maxWeightG: 1000,
      maxBudget: 250,
      tempLowF: 15,
      durationDays: 3,
      environment: "mountain",
    },
  };

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>Trip Settings</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        <label>Max Weight (g)<br />
          <input type="number" value={value.maxWeightG} onChange={set("maxWeightG")} />
        </label>
        <label>Max Budget ($)<br />
          <input type="number" value={value.maxBudget} onChange={set("maxBudget")} />
        </label>
        <label>Low Temp (°F)<br />
          <input type="number" value={value.tempLowF} onChange={set("tempLowF")} />
        </label>
        <label>Days<br />
          <input type="number" value={value.durationDays} onChange={set("durationDays")} />
        </label>
        <label>Environment<br />
          <select value={value.environment} onChange={set("environment")}>
            <option value="mountain">mountain</option>
            <option value="forest">forest</option>
            <option value="desert">desert</option>
            <option value="snow">snow</option>
          </select>
        </label>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <PresetButton label="🪶 Ultralight" onClick={() => onChange(PRESETS.ultralight)} />
        <PresetButton label="⚖️ Balanced" onClick={() => onChange(PRESETS.balanced)} />
        <PresetButton label="🛡️ Safety-First" onClick={() => onChange(PRESETS.safety)} />
      </div>

      <button
        onClick={onOptimize}
        disabled={disabled}
        style={{ marginTop: 12, padding: "10px 14px", cursor: "pointer" }}
      >
        {disabled ? "Optimizing..." : "Optimize"}
      </button>
    </div>
  );

  function PresetButton({ label, onClick }) {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{
          padding: "6px 10px",
          borderRadius: 999,
          border: "1px solid #555",
          background: "rgba(255,255,255,0.05)",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        {label}
      </button>
    );
  }
}
