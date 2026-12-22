export type CommunityDiscussion = {
  id: string;
  author: string;
  title: string;
  timestamp: string;
  dateTime: string;
  category: string;
  likes: number;
  replies: number;
  trending?: boolean;
  mine?: boolean;
  excerpt?: string;
};

export const communityDiscussions: CommunityDiscussion[] = [
  {
    id: "1",
    author: "Maya Chen",
    title: "How do you structure your first mentorship session?",
    timestamp: "2h ago",
    dateTime: "2026-12-22T01:18:00Z",
    category: "Mentorship",
    likes: 24,
    replies: 8,
    trending: true,
  },
  {
    id: "2",
    author: "Jordan Rivera",
    title: "Best resources for system design practice",
    timestamp: "5h ago",
    dateTime: "2026-12-21T22:18:00Z",
    category: "Engineering",
    likes: 18,
    replies: 12,
    trending: true,
  },
  {
    id: "3",
    author: "Aisha Patel",
    title: "Sharing my career transition roadmap",
    timestamp: "1d ago",
    dateTime: "2026-12-21T03:18:00Z",
    category: "Career",
    likes: 9,
    replies: 3,
    mine: true,
  },
];
