import { Stud, Owner } from "./types";

export const owners: Owner[] = [
  {
    id: "owner-1",
    name: "Ava Johnson",
    kennelName: "Titan Ridge Kennels",
    location: "Austin, TX, USA",
    profilePhoto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=300&auto=format&fit=crop",
    contact: { email: "ava@titanridge.com", instagram: "titanridgebullies" },
    bio: "Selective XL American Bully program focused on structure, temperament, and health testing."
  }
];

export const studs: Stud[] = [
  {
    id: "stud-king",
    name: "King Atlas",
    photos: [
      "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1200&auto=format&fit=crop"
    ],
    pedigree: "",
    healthTests: [
      { name: "Embark DNA", result: "clear" },
      { name: "OFA Hips", result: "clear" }
    ],
    achievements: [
      { title: "Best XL Male", event: "ABKC Regional", year: 2024 }
    ],
    color: "Blue Brindle",
    size: "XL",
    bloodline: "Razor's Edge x Gottyline (example)",
    location: { city: "Austin", state: "TX", country: "USA", lat: 30.2672, lng: -97.7431 },
    ownerId: "owner-1",
    availability: "open",
    dateAdded: "2025-08-10",
    fee: 2500
  },
  {
    id: "stud-ghost",
    name: "Ghost Prime",
    photos: [
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1200&auto=format&fit=crop"
    ],
    pedigree: "",
    healthTests: [{ name: "Embark DNA", result: "pending" }],
    achievements: [],
    color: "White",
    size: "XL",
    location: { city: "Miami", state: "FL", country: "USA" },
    ownerId: "owner-1",
    availability: "limited",
    dateAdded: "2025-08-12",
    fee: 3000
  }
];
