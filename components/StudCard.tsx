import Link from "next/link";
import Image from "next/image";
import { Stud } from "@/lib/types";
import { currency } from "@/lib/utils";

export default function StudCard({ stud }: { stud: Stud }) {
  return (
    <div className="card overflow-hidden">
      <div className="relative h-56">
        <Image src={stud.photos[0] || "/placeholder.jpg"} alt={stud.name} fill className="object-cover" />
        <div className="absolute top-3 left-3 bg-black/60 text-xs px-3 py-1 rounded-full">
          {stud.location.city}{stud.location.state ? `, ${stud.location.state}` : ""}
        </div>
        <div className="absolute top-3 right-3 bg-gold text-black text-xs px-3 py-1 rounded-full">
          {stud.availability.toUpperCase()}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{stud.name}</h3>
          <span className="text-white/70">{currency(stud.fee)}</span>
        </div>
        <div className="text-white/70 text-sm mt-1">{stud.color} • {stud.size}</div>
        <div className="mt-4 flex gap-3">
          <Link href={`/stud/${stud.id}`} className="px-4 py-2 rounded-full bg-gold text-black text-sm font-semibold">View</Link>
          <a href={`mailto:contact@leagueofbullies.us?subject=Inquiry about ${stud.name}`} className="px-4 py-2 rounded-full border border-white/20 text-sm">Inquire</a>
        </div>
      </div>
    </div>
  );
}
