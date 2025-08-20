export default function StatsSection() {
  const stats = [
    { label: "Registered Studs", value: "500+" },
    { label: "Countries", value: "30+" },
    { label: "Avg. Response", value: "<24h" },
  ];
  return (
    <section className="container-p -mt-10 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-6 text-center">
            <div className="text-3xl font-bold text-gold">{s.value}</div>
            <div className="text-white/70 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
