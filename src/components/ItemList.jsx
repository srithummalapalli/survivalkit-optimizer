export default function ItemList({ title, items }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
        {items.map((it) => (
          <div key={it.id} style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
            <div style={{ fontWeight: 700 }}>{it.name}</div>
            <div style={{ opacity: 0.7 }}>{it.category}</div>
            <div style={{ marginTop: 6 }}>{it.weightG} g · ${it.cost}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
