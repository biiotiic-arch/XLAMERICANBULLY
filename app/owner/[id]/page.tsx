import { owners, studs } from "@/lib/data";
import StudCard from "@/components/StudCard";
import { notFound } from "next/navigation";

export default function OwnerPage({ params }: { params: { id: string }}) {
  const owner = owners.find(o => o.id === params.id);
  if (!owner) return notFound();
  const myStuds = studs.filter(s => s.ownerId === owner.id);

  return (
    <div className="container-p py-10">
      <div className="card p-6 flex items-center gap-4">
        <img src={owner.profilePhoto ?? "/logo.svg"} className="h-16 w-16 rounded-full object-cover" alt={owner.name} />
        <div>
          <h1 className="text-2xl font-semibold">{owner.kennelName ?? owner.name}</h1>
          <p className="text-white/70">{owner.location}</p>
        </div>
      </div>
      <h2 className="text-xl font-semibold mt-8 mb-4">Studs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {myStuds.map(s => <StudCard key={s.id} stud={s} />)}
      </div>
    </div>
  );
}
