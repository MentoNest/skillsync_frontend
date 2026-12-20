import type {
  Mentor,
  MentorAvailability,
  MentorExperienceLevel,
  MentorSortOption,
  MentorSortOrder,
} from "@/types/mentor";

export type {
  Mentor,
  MentorAvailability,
  MentorExperienceLevel,
  MentorSortOption,
  MentorSortOrder,
  MentorQueryParams,
  MentorListResponse,
  PaginationMeta,
} from "@/types/mentor";

export type ExperienceLevel = "Junior" | "Mid-Level" | "Senior" | "Executive";

export const MENTOR_EXPERIENCE_LEVELS: MentorExperienceLevel[] = [
  "Entry",
  "Mid",
  "Senior",
  "Staff",
  "Principal",
  "Executive",
];

export const MENTOR_AVAILABILITIES: MentorAvailability[] = [
  "Available",
  "Busy",
  "Fully Booked",
];

export const MENTOR_INDUSTRIES: string[] = [
  "Design",
  "Software Engineering",
  "Product",
  "Data & AI",
  "Career Services",
  "Marketing",
];

export const MENTOR_SORT_OPTIONS: {
  value: MentorSortOption;
  label: string;
  defaultOrder: MentorSortOrder;
}[] = [
  { value: "rating", label: "Rating", defaultOrder: "desc" },
  { value: "price", label: "Price", defaultOrder: "asc" },
  { value: "experience", label: "Experience", defaultOrder: "desc" },
  { value: "popularity", label: "Popularity", defaultOrder: "desc" },
];

const EXPERIENCE_RANK: Record<MentorExperienceLevel, number> = {
  Entry: 1,
  Junior: 1,
  Mid: 2,
  "Mid-Level": 2,
  Senior: 3,
  Staff: 4,
  Principal: 5,
  Executive: 6,
};

export function sortMentors(
  list: Mentor[],
  sort: MentorSortOption,
  order?: MentorSortOrder,
): Mentor[] {
  const defaultOrder =
    MENTOR_SORT_OPTIONS.find((option) => option.value === sort)?.defaultOrder ??
    "desc";
  const direction = (order ?? defaultOrder) === "asc" ? 1 : -1;

  return [...list].sort((a, b) => {
    switch (sort) {
      case "rating":
        return (a.rating - b.rating) * direction;
      case "price":
        return (a.hourlyRate - b.hourlyRate) * direction;
      case "experience": {
        const expA = a.experienceYears ?? EXPERIENCE_RANK[a.experienceLevel] * 2;
        const expB = b.experienceYears ?? EXPERIENCE_RANK[b.experienceLevel] * 2;
        return (expA - expB) * direction;
      }
      case "popularity":
        return ((a.reviewCount ?? 0) - (b.reviewCount ?? 0)) * direction;
      default:
        return 0;
    }
  });
}

export const mentors: Mentor[] = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    avatar: "https://i.pravatar.cc/160?img=47",
    headline: "Senior Product Designer",
    role: "Senior Product Designer",
    bio: "I help designers build strong portfolios, sharpen product thinking, and grow into leadership.",
    skills: ["Product Design", "Figma", "UX Research", "Design Systems", "Leadership"],
    industry: "Design",
    experienceLevel: "Senior",
    experienceYears: 8,
    rating: 4.9,
    reviewCount: 42,
    hourlyRate: 120,
    availability: "Available",
    isFeatured: true,
  },
  {
    id: "jordan-rivera",
    name: "Jordan Rivera",
    avatar: "https://i.pravatar.cc/160?img=12",
    headline: "Staff Software Engineer",
    role: "Staff Software Engineer",
    bio: "I mentor developers on frontend engineering, technical interviews, and building resilient teams.",
    skills: ["React", "TypeScript", "System Design", "Accessibility", "Frontend"],
    industry: "Software Engineering",
    experienceLevel: "Executive",
    experienceYears: 11,
    rating: 4.8,
    reviewCount: 58,
    hourlyRate: 150,
    availability: "Busy",
    isFeatured: true,
  },
  {
    id: "aisha-patel",
    name: "Aisha Patel",
    avatar: "https://i.pravatar.cc/160?img=32",
    headline: "Career Coach",
    role: "Career Coach",
    bio: "I help early-career professionals navigate job searches, career changes, and confident communication.",
    skills: ["Career Planning", "Interviewing", "Communication", "Networking", "Product Management"],
    industry: "Career Services",
    experienceLevel: "Mid-Level",
    experienceYears: 7,
    rating: 4.7,
    reviewCount: 29,
    hourlyRate: 95,
    availability: "Fully Booked",
    isFeatured: false,
  },
  {
    id: "samuel-okafor",
    name: "Samuel Okafor",
    headline: "DevOps Engineer",
    role: "DevOps Engineer",
    bio: "I guide engineers through cloud infrastructure, CI/CD, and reliable platform practices.",
    skills: ["DevOps", "AWS", "CI/CD", "Kubernetes"],
    industry: "Software Engineering",
    experienceLevel: "Senior",
    experienceYears: 9,
    rating: 4.8,
    reviewCount: 34,
    hourlyRate: 135,
    availability: "Available",
  },
  {
    id: "lina-park",
    name: "Lina Park",
    headline: "Backend Engineer",
    role: "Backend Engineer",
    bio: "I help developers master backend systems, APIs, and scalable service design.",
    skills: ["Backend", "Node.js", "APIs", "Databases"],
    industry: "Software Engineering",
    experienceLevel: "Junior",
    experienceYears: 4,
    rating: 4.6,
    reviewCount: 19,
    hourlyRate: 85,
    availability: "Available",
  },
  {
    id: "priya-mehta",
    name: "Priya Mehta",
    headline: "Product Manager",
    role: "Product Manager",
    bio: "I mentor aspiring PMs on roadmaps, stakeholder alignment, and product strategy.",
    skills: ["Product Management", "Strategy", "Roadmapping", "Analytics"],
    industry: "Product",
    experienceLevel: "Senior",
    experienceYears: 8,
    rating: 4.9,
    reviewCount: 46,
    hourlyRate: 140,
    availability: "Busy",
  },
];

export function getMentorById(id: string): Mentor | undefined {
  return mentors.find((mentor) => mentor.id === id);
}

export const mentorIndustries = Array.from(new Set(mentors.map((m) => m.industry))).sort();
export const mentorExpertiseOptions = [
  "Frontend",
  "Backend",
  "UI/UX",
  "Product Management",
  "DevOps",
] as const;
export const experienceLevels: ExperienceLevel[] = ["Junior", "Mid-Level", "Senior", "Executive"];
