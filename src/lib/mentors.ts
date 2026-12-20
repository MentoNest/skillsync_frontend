export type MentorAvailability = "Available" | "Busy" | "Fully Booked";

export type Mentor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  availability: MentorAvailability;
  imageUrl?: string;
  hourlyRate: number;
  rating: number;
  reviewCount: number;
};

export const mentors: Mentor[] = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    role: "Senior Product Designer",
    bio: "I help designers build strong portfolios, sharpen product thinking, and grow into leadership.",
    skills: ["Product Design", "Figma", "UX Research", "Design Systems", "Leadership"],
    availability: "Available",
    imageUrl: "https://i.pravatar.cc/256?img=47",
    hourlyRate: 120,
    rating: 4.9,
    reviewCount: 42,
  },
  {
    id: "jordan-rivera",
    name: "Jordan Rivera",
    role: "Staff Software Engineer",
    bio: "I mentor developers on frontend engineering, technical interviews, and building resilient teams.",
    skills: ["React", "TypeScript", "System Design", "Accessibility"],
    availability: "Busy",
    imageUrl: "https://i.pravatar.cc/256?img=12",
    hourlyRate: 160,
    rating: 4.7,
    reviewCount: 31,
  },
  {
    id: "aisha-patel",
    name: "Aisha Patel",
    role: "Career Coach",
    bio: "I help early-career professionals navigate job searches, career changes, and confident communication.",
    skills: ["Career Planning", "Interviewing", "Communication", "Networking"],
    availability: "Fully Booked",
    hourlyRate: 95,
    rating: 4.8,
    reviewCount: 27,
  },
];

export function getMentorById(id: string) {
  return mentors.find((mentor) => mentor.id === id);
}
