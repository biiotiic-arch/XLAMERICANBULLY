import { studs, owners } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function StudDetail({ params }: { params: { id: string }}) {
  const stud = studs.find(s => s.id === params.id);
  if (!stud) return notFound();
  const owner = owners.find(o => o.id === stud.ownerId);

  return (
    <div className="container-p py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 card overflow-hidden">
          <div className="relative h-80">
            <Image src={stud.photos[0] || "/placeholder.jpg"} alt={stud.name} fill className="object-cover" />
          </div>
          <div className="p-6">
            <h1 className="text-3xl font-semibold">{stud.name}</h1>
            <div className="text-white/70 mt-1">{stud.color} • {stud.size} • {stud.bloodline ?? "—"}</div>
            <div className="mt-6">
              <h3 className="font-semibold text-gold">Health Tests</h3>
              <ul className="list-disc list-inside text-white/80 mt-2">
                {stud.healthTests.map((h, i) => <li key={i}>{h.name}: {h.result}</li>)}
              </ul>
            </div>
            {stud.achievements.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-gold">Achievements</h3>
                <ul className="list-disc list-inside text-white/80 mt-2">
                  {stud.achievements.map((a, i) => <li key={i}>{a.title}{a.event ? ` — ${a.event}` : ""}{a.year ? ` (${a.year})` : ""}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold mb-2">Owner</h3>
            {owner ? (
              <div className="flex items-center gap-3">
                <img src={owner.profilePhoto ?? "/logo.svg"} alt={owner.name} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <div>{owner.kennelName ?? owner.name}</div>
                  <div className="text-white/70 text-sm">{owner.location}</div>
                </div>
              </div>
            ) : <div>Unknown Owner</div>}
          </div>
          <div className="card p-6">
            <h3 className="font-semibold mb-3">Send Inquiry</h3>
            <a href={`mailto:contact@leagueofbullies.us?subject=Stud Inquiry: ${stud.name}`} className="px-5 py-3 rounded-full bg-gold text-black font-semibold inline-block">Email Owner</a>
            <p className="text-white/60 text-xs mt-3">Custom forms & messaging can be added via API routes + database.</p>
          </div>
          <Link href="/browse" className="block text-center px-5 py-3 rounded-full border border-white/20">Back to Browse</Link>
        </aside>
      </div>
    </div>
  );
}
