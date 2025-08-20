import { studs } from "@/lib/data";
import StudCard from "./StudCard";

export default function FeaturedStuds() {
  const featured = studs.slice(0, 3);
  return (
    <section className="container-p mt-12">
      <h2 className="text-2xl font-semibold mb-6">Featured Studs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {featured.map(s => <StudCard key={s.id} stud={s} />)}
      </div>
    </section>
  );
}
