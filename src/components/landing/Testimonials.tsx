import Image from "next/image";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatarSrc: string;
  rating?: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Amara Nwosu",
    role: "Frontend Developer",
    quote:
      "SkillSync connected me with a mentor who helped me land my first frontend role. The guidance was practical and genuinely supportive.",
    avatarSrc: "https://i.pravatar.cc/128?img=47",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Product Designer",
    quote:
      "The learning resources and feedback loops gave me the confidence to level up my design career. I always knew what to focus on next.",
    avatarSrc: "https://i.pravatar.cc/128?img=12",
    rating: 5,
  },
  {
    name: "Sofia Martinez",
    role: "Data Analyst",
    quote:
      "I loved how personal the experience felt. My mentor understood my goals and helped me build a portfolio I'm proud of.",
    avatarSrc: "https://i.pravatar.cc/128?img=32",
    rating: 4,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1 text-amber-500"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < rating;
        return (
          <svg
            key={index}
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-4 w-4"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="m10 2.5 2.47 5 5.53.8-4 3.9.95 5.5L10 15.1 5.05 17.7 6 12.2 2 8.3l5.53-.8L10 2.5Z" />
          </svg>
        );
      })}
    </div>
  );
}

function TestimonialCard({ name, role, quote, avatarSrc, rating }: Testimonial) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      {typeof rating === "number" ? <StarRating rating={rating} /> : null}
      <blockquote className="flex-1 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        “{quote}”
      </blockquote>
      <div className="flex items-center gap-4">
        <Image
          src={avatarSrc}
          alt=""
          width={48}
          height={48}
          sizes="48px"
          loading="lazy"
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {name}
          </p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">{role}</p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="w-full bg-white px-6 py-16 sm:py-20 dark:bg-zinc-950"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50"
          >
            Loved by learners around the world
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Hear from people who used SkillSync to learn new skills, find
            mentors, and grow their careers.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
