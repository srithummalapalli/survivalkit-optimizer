import { useEffect, useState } from "react";

const STORAGE_KEY = "survivalkit_saved_trips";

export default function SaveLoadPanel({ trip, result, onLoad }) {

  const [savedTrips, setSavedTrips] = useState([]);
  const [name, setName] = useState("");

  // Load saved trips on startup
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    setSavedTrips(data);
  }, []);

  function saveTrip() {

    if (!result) {
      alert("Run optimization first!");
      return;
    }

    const newTrip = {
      id: crypto.randomUUID(),
      name: name || `Trip ${savedTrips.length + 1}`,
      trip,
      result,
      date: new Date().toLocaleString()
    };

    const updated = [newTrip, ...savedTrips];

    setSavedTrips(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setName("");
  }

  function loadTrip(entry) {
    onLoad(entry.trip, entry.result);
  }

  return (
    <div style={{marginTop:20}}>

      <h3>Saved Trips</h3>

      <div style={{display:"flex",gap:8}}>
        <input
          placeholder="Trip name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <button onClick={saveTrip}>
          Save Trip
        </button>
      </div>

      <div style={{marginTop:10}}>

        {savedTrips.map(t => (
          <div key={t.id} style={{
            border:"1px solid #444",
            padding:8,
            marginTop:6,
            borderRadius:8
          }}>

            <b>{t.name}</b>

            <div style={{fontSize:12,opacity:0.6}}>
              {t.date}
            </div>

            <button onClick={()=>loadTrip(t)}>
              Load
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}