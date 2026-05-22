import { useEffect, useState } from "react";
import { getItems, optimizeTrip } from "./api/client";
import TripForm from "./components/TripForm";
import ResultSummary from "./components/ResultSummary";
import ItemList from "./components/ItemList";
import SaveLoadPanel from "./components/SaveLoadPanel";

export default function App() {
  const [items, setItems] = useState([]);
  const [result, setResult] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const [trip, setTrip] = useState({
    maxWeightG: 800,
    maxBudget: 120,
    tempLowF: 25,
    durationDays: 2,
    environment: "mountain",
  });

  useEffect(() => {
    (async () => {
      try {
        setErr("");
        setItems(await getItems());
      } catch {
        setErr("Failed to load items. Is backend running?");
      }
    })();
  }, []);

  async function onOptimize() {
    try {
      setBusy(true);
      setErr("");
      setResult(await optimizeTrip(trip));
    } catch {
      setErr("Optimize failed. Check backend + /api/optimize.");
    } finally {
      setBusy(false);
    }
  }

  function handleLoad(tripData, resultData) {
    setTrip(tripData);
    setResult(resultData);
  }


  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 1100, margin: "40px auto", padding: 16 }}>
      <h1 style={{ marginBottom: 6 }}>SurvivalKit Optimizer</h1>
      <div style={{ opacity: 0.7, marginBottom: 16 }}>
        React (Vite) → Spring Boot → Postgres (Docker)
      </div>

      {err && <p style={{ color: "crimson" }}>{err}</p>}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <TripForm value={trip} onChange={setTrip} onOptimize={onOptimize} disabled={busy} />
        <ResultSummary result={result} />
      </div>

      <div style={{ marginTop: 14 }}>
        <ItemList title="Available Items" items={items} />
      </div>

      {result?.items?.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <ItemList title="Selected Items" items={result.items} />
        </div>
      )}

      <ResultSummary result={result} />

      <SaveLoadPanel
        trip={trip}
        result={result}
        onLoad={handleLoad}
      />
    </div>
  );
}
