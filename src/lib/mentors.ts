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

export const mentors: Mentor[] = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    role: "Senior Product Designer",
    bio: "I help designers build strong portfolios, sharpen product thinking, and grow into leadership.",
    skills: ["Product Design", "Figma", "UX Research", "Design Systems", "Leadership"],
    industry: "Design",
    experienceLevel: "Senior",
    availability: "Available",
  },
  {
    id: "jordan-rivera",
    name: "Jordan Rivera",
    role: "Staff Software Engineer",
    bio: "I mentor developers on frontend engineering, technical interviews, and building resilient teams.",
    skills: ["React", "TypeScript", "System Design", "Accessibility", "Frontend"],
    industry: "Software Engineering",
    experienceLevel: "Executive",
    availability: "Busy",
  },
  {
    id: "aisha-patel",
    name: "Aisha Patel",
    role: "Career Coach",
    bio: "I help early-career professionals navigate job searches, career changes, and confident communication.",
    skills: ["Career Planning", "Interviewing", "Communication", "Networking", "Product Management"],
    industry: "Career Services",
    experienceLevel: "Mid-Level",
    availability: "Fully Booked",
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

export function getMentorById(id: string) {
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
