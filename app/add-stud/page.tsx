'use client';
import { useState } from "react";
import { Stud } from "@/lib/types";
import Link from "next/link";

export default function AddStudPage() {
  const [submitted, setSubmitted] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="container-p py-16">
        <div className="card p-8 text-center">
          <h1 className="text-2xl font-semibold">Thanks for submitting your stud!</h1>
          <p className="text-white/70 mt-2">Our team will review and publish it shortly.</p>
          <Link href="/browse" className="inline-block mt-6 px-5 py-3 rounded-full bg-gold text-black font-semibold">Back to Browse</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-p py-10">
      <h1 className="text-3xl font-semibold mb-6">Add Your Stud</h1>
      <form onSubmit={submit} className="card p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input required name="name" placeholder="Name" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2" />
        <input required name="location" placeholder="City, State, Country" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2" />
        <input name="bloodline" placeholder="Bloodline" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2" />
        <input name="color" placeholder="Color" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2" />
        <select name="size" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2">
          <option>XL</option>
          <option>XXL</option>
          <option>Standard</option>
          <option>Pocket</option>
        </select>
        <input name="photo" placeholder="Photo URL" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2 md:col-span-2" />
        <textarea name="health" placeholder="Health Tests (comma separated)" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2 md:col-span-2" />
        <textarea name="achievements" placeholder="Achievements (comma separated)" className="bg-black/30 border border-white/10 rounded-xl px-3 py-2 md:col-span-2" />
        <div className="md:col-span-2 flex justify-end">
          <button className="px-5 py-3 rounded-full bg-gold text-black font-semibold">Submit</button>
        </div>
      </form>
      <p className="text-white/60 text-sm mt-4">Note: This demo stores nothing. Connect Supabase or your database to persist data.</p>
    </div>
  );
}
