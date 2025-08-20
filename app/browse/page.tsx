'use client';
import { useMemo, useState } from "react";
import { studs } from "@/lib/data";
import { Stud } from "@/lib/types";
import StudCard from "@/components/StudCard";
import FilterDrawer, { Filters } from "@/components/FilterDrawer";

function matches(stud: Stud, f: Filters) {
  if (f.query) {
    const q = f.query.toLowerCase();
    const hay = [stud.name, stud.bloodline, stud.color].join(" ").toLowerCase();
    if (!hay.includes(q)) return false;
  }
  if (f.location) {
    const loc = `${stud.location.city} ${stud.location.state ?? ""} ${stud.location.country}`.toLowerCase();
    if (!loc.includes(f.location.toLowerCase())) return false;
  }
  if (f.color && !stud.color.toLowerCase().includes(f.color.toLowerCase())) return false;
  if (f.size && stud.size !== f.size) return false;
  if (f.health) {
    const has = stud.healthTests.some(h => h.name.toLowerCase().includes(f.health!.toLowerCase()));
    if (!has) return false;
  }
  return true;
}

export default function BrowsePage() {
  const [filters, setFilters] = useState<Filters>({});
  const filtered = useMemo(() => studs.filter(s => matches(s, filters)), [filters]);

  return (
    <div className="container-p py-10">
      <h1 className="text-3xl font-semibold mb-4">Browse Studs</h1>
      <FilterDrawer onChange={setFilters} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {filtered.map(s => <StudCard key={s.id} stud={s} />)}
      </div>
      {filtered.length === 0 && (
        <div className="text-white/70 mt-10">No studs match your filters. Try adjusting them.</div>
      )}
    </div>
  );
}
