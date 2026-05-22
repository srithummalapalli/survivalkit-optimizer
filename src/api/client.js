// frontend/src/api/client.js

export async function getItems() {
  const res = await fetch("/api/items");

  if (!res.ok) {
    throw new Error("Failed to fetch items");
  }

  return res.json();
}

export async function optimizeTrip(trip) {
  const res = await fetch("/api/optimize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(trip),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Optimize failed");
  }

  return res.json();
}
