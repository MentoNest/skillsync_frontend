import type { DiscussionComment } from "@/components/community/DiscussionCommentsSection";

// Placeholder sample data shared by the community feed and discussion detail
// pages until the community API is integrated.
export type SampleDiscussion = {
  id: string;
  author: string;
  title: string;
  body: string;
  timestamp: string;
  category: string;
  likes: number;
  replies: number;
  trending?: boolean;
  mine?: boolean;
};

export const SAMPLE_DISCUSSIONS: SampleDiscussion[] = [
  {
    id: "1",
    author: "Maya Chen",
    title: "How do you structure your first mentorship session?",
    body: "I like to treat the first meeting as a chance to build trust and set expectations. We share a little about our backgrounds, agree on what success looks like, and choose one small goal to work on before the next session. What has worked well for you?",
    timestamp: "2h ago",
    category: "Mentorship",
    likes: 24,
    replies: 8,
    trending: true,
  },
  {
    id: "2",
    author: "Jordan Rivera",
    title: "Best resources for system design practice",
    body: "I'm preparing for mid-level software interviews and want to get more consistent with system design. Which resources or practice routines helped you most? I'd especially appreciate advice on explaining trade-offs and getting feedback.",
    timestamp: "5h ago",
    category: "Engineering",
    likes: 18,
    replies: 12,
    trending: true,
  },
  {
    id: "3",
    author: "Aisha Patel",
    title: "Sharing my career transition roadmap",
    body: "After several years in customer support, I'm working toward a frontend engineering role. I'm focusing on JavaScript fundamentals, building projects that solve real problems, and asking for regular code reviews. I'd love to hear what helped others make a similar transition.",
    timestamp: "1d ago",
    category: "Career",
    likes: 9,
    replies: 3,
    mine: true,
  },
];

export const SAMPLE_COMMENTS_BY_DISCUSSION_ID: Record<string, DiscussionComment[]> = {
  "1": [
    {
      id: "1-1",
      author: { name: "Priya Nair" },
      timestamp: "1h ago",
      body: "I start with introductions and ask what they want to get out of the mentorship, then we agree on how often we'll meet and how we'll communicate between sessions. Setting expectations early makes everything else easier.",
    },
    {
      id: "1-2",
      author: { name: "Daniel Okafor" },
      timestamp: "40m ago",
      body: "A short agenda helps a lot. I usually split the first session into three parts: their background, their goals for the next few months, and one concrete next step they can take before we meet again.",
    },
    {
      id: "1-3",
      author: { name: "Sofia Marino" },
      timestamp: "15m ago",
      body: "Leave room for questions at the end, and don't try to cover everything in one sitting. The best first sessions I've had felt like a conversation, not an interview.",
    },
  ],
  "2": [
    {
      id: "2-1",
      author: { name: "Tom Becker" },
      timestamp: "3h ago",
      body: "Practising out loud with a partner made the biggest difference for me. Explaining your trade-offs as you go is a skill of its own, and it's hard to build that by reading alone.",
    },
    {
      id: "2-2",
      author: { name: "Lena Fischer" },
      timestamp: "1h ago",
      body: "I'd add: revisit the same problem a week later and see if you'd design it differently. That repetition is where the patterns really stick.",
    },
  ],
  "3": [],
};
