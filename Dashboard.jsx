// Practice project: React dashboard UI starter (learning only)
const stats = [
  { label: "Users", value: "1,240" },
  { label: "Orders", value: "386" },
  { label: "Revenue", value: "Rs 92,400" },
  { label: "Alerts", value: "7" },
];

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <p>{label}</p>
      <h2>{value}</h2>
    </div>
  );
}

export default function Dashboard() {
  return (
    <main className="dashboard">
      <h1>Dashboard</h1>
      <section className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </section>
      <p>Sample data only - connect an API to make it live.</p>
    </main>
  );
}
