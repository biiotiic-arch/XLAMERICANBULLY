'use client';
import { useState } from "react";

export type Filters = {
  query?: string;
  location?: string;
  color?: string;
  size?: string;
  health?: string;
};

export default function FilterDrawer({ onChange }: { onChange: (f: Filters) => void }) {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<Filters>({});

  function update<K extends keyof Filters>(k: K, v: Filters[K]) {
    const next = { ...f, [k]: v };
    setF(next);
    onChange(next);
  }

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <div className="font-semibold">Filters</div>
        <button className="text-sm underline" onClick={() => setOpen(v => !v)}>{open ? "Hide" : "Show"}</button>
      </div>
      {open && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          <input placeholder="Search by name, bloodline" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2"
                 onChange={e => update('query', e.target.value)} />
          <input placeholder="Location" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2"
                 onChange={e => update('location', e.target.value)} />
          <select className="bg-black/30 border border-white/10 rounded-xl px-3 py-2" onChange={e => update('size', e.target.value)}>
            <option value="">Any Size</option>
            <option>XL</option>
            <option>XXL</option>
            <option>Standard</option>
            <option>Pocket</option>
          </select>
          <input placeholder="Color" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2"
                 onChange={e => update('color', e.target.value)} />
          <input placeholder="Health Test (e.g., Embark)" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2"
                 onChange={e => update('health', e.target.value)} />
        </div>
      )}
    </div>
  );
}
