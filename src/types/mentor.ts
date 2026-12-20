export type MentorAvailability = "Available" | "Busy" | "Fully Booked";

export type MentorExperienceLevel =
  | "Entry"
  | "Junior"
  | "Mid"
  | "Mid-Level"
  | "Senior"
  | "Staff"
  | "Principal"
  | "Executive";

export type MentorSortOption =
  | "rating"
  | "price"
  | "experience"
  | "popularity";

export type MentorSortOrder = "asc" | "desc";

export interface Mentor {
  id: string;
  name: string;
  avatar?: string;
  headline: string;
  role?: string;
  bio: string;
  skills: string[];
  industry: string;
  experienceLevel: MentorExperienceLevel;
  experienceYears?: number;
  rating: number;
  reviewCount?: number;
  hourlyRate: number;
  availability: MentorAvailability;
  isFeatured?: boolean;
}

export interface MentorQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  industry?: string;
  experienceLevel?: MentorExperienceLevel;
  availability?: MentorAvailability;
  skill?: string;
  sort?: MentorSortOption;
  order?: MentorSortOrder;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface MentorListResponse {
  data: Mentor[];
  meta: PaginationMeta;
}
