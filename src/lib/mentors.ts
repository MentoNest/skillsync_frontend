export type MentorAvailability = "Available" | "Busy" | "Fully Booked";
export type ExperienceLevel = "Junior" | "Mid-Level" | "Senior" | "Executive";

export type Mentor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  industry: string;
  experienceLevel: ExperienceLevel;
  availability: MentorAvailability;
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
    bio: "I help designers build strong portfolios, sharpen product thinking, and grow into leadership.",
    skills: ["Product Design", "Figma", "UX Research", "Design Systems", "Leadership"],
    industry: "Design",
    experienceLevel: "Senior",
    availability: "Available",
    isFeatured: true,
  },
  {
    id: "jordan-rivera",
    name: "Jordan Rivera",
    avatar: "https://i.pravatar.cc/160?img=12",
    headline: "Staff Software Engineer",
    bio: "I mentor developers on frontend engineering, technical interviews, and building resilient teams.",
    skills: ["React", "TypeScript", "System Design", "Accessibility", "Frontend"],
    industry: "Software Engineering",
    experienceLevel: "Executive",
    availability: "Busy",
    isFeatured: true,
  },
  {
    id: "aisha-patel",
    name: "Aisha Patel",
    avatar: "https://i.pravatar.cc/160?img=32",
    headline: "Career Coach",
    bio: "I help early-career professionals navigate job searches, career changes, and confident communication.",
    skills: ["Career Planning", "Interviewing", "Communication", "Networking", "Product Management"],
    industry: "Career Services",
    experienceLevel: "Mid-Level",
    availability: "Fully Booked",
    isFeatured: false,
  },
  {
    id: "samuel-okafor",
    name: "Samuel Okafor",
    role: "DevOps Engineer",
    bio: "I guide engineers through cloud infrastructure, CI/CD, and reliable platform practices.",
    skills: ["DevOps", "AWS", "CI/CD", "Kubernetes"],
    industry: "Software Engineering",
    experienceLevel: "Senior",
    availability: "Available",
  },
  {
    id: "lina-park",
    name: "Lina Park",
    role: "Backend Engineer",
    bio: "I help developers master backend systems, APIs, and scalable service design.",
    skills: ["Backend", "Node.js", "APIs", "Databases"],
    industry: "Software Engineering",
    experienceLevel: "Junior",
    availability: "Available",
  },
  {
    id: "priya-mehta",
    name: "Priya Mehta",
    role: "Product Manager",
    bio: "I mentor aspiring PMs on roadmaps, stakeholder alignment, and product strategy.",
    skills: ["Product Management", "Strategy", "Roadmapping", "Analytics"],
    industry: "Product",
    experienceLevel: "Senior",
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
