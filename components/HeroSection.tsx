import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy to-black opacity-60" />
      <img
        src="https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=1600&auto=format&fit=crop"
        alt="XL American Bully"
        className="w-full h-[60vh] object-cover opacity-40"
      />
      <div className="container-p absolute inset-0 flex flex-col justify-center">
        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">
          Find the Perfect <span className="text-gold">XL American Bully</span> Stud
        </h1>
        <p className="mt-4 text-white/80 max-w-2xl">
          Verified profiles, health tests, and pedigrees. Built for serious breeders worldwide.
        </p>
        <div className="mt-8 flex gap-4">
          <Link href="/browse" className="px-5 py-3 rounded-full bg-gold text-black font-semibold">Browse Studs</Link>
          <Link href="/add-stud" className="px-5 py-3 rounded-full border border-white/20 hover:border-gold">Add Your Stud</Link>
        </div>
      </div>
    </section>
  );
}
