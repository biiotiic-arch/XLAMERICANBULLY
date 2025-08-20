export type HealthTest = {
  name: string;
  result: "clear" | "carrier" | "affected" | "pending";
};

export type Achievement = {
  title: string;
  event?: string;
  year?: number;
};

export type Stud = {
  id: string;
  name: string;
  photos: string[];
  pedigree?: string; // URL to PDF or details
  healthTests: HealthTest[];
  achievements: Achievement[];
  color: string;
  size: "XL" | "XXL" | "Pocket" | "Standard";
  bloodline?: string;
  location: { city: string; state?: string; country: string; lat?: number; lng?: number };
  ownerId: string;
  availability: "open" | "limited" | "closed";
  dateAdded: string;
  fee?: number;
};

export type Owner = {
  id: string;
  name: string;
  profilePhoto?: string;
  kennelName?: string;
  location?: string;
  contact?: { email?: string; phone?: string; instagram?: string };
  bio?: string;
};

export type Inquiry = {
  id: string;
  studId: string;
  inquirerName: string;
  inquirerEmail: string;
  message: string;
  status: "new" | "responded" | "closed";
  createdAt: string;
};
