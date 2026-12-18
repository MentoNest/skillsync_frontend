import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export type Track = { image: string; category: string; title: string; description: string; lessons: number; duration: string; href: string };

export const CategoryBadge = ({ label, className = 'bg-indigo-100 text-indigo-700' }: { label: string; className?: string }) => (
  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${className}`}>{label}</span>
);
export const ResourceCategoryCard = ({ icon, title, description, href }: { icon: ReactNode; title: string; description: string; href: string }) => (
  <Link href={href} className="block rounded-xl border p-5 hover:shadow-md">{icon}<h3 className="mt-3 font-semibold">{title}</h3><p className="text-sm">{description}</p></Link>
);
export const LearningTrackCard = ({ track }: { track: Track }) => (
  <article className="overflow-hidden rounded-xl border">
    <Image src={track.image} alt="" width={400} height={200} className="h-40 w-full object-cover" />
    <div className="space-y-2 p-5">
      <CategoryBadge label={track.category} />
      <h3 className="font-semibold">{track.title}</h3>
      <p className="text-sm">{track.description}</p>
      <p className="text-xs">{track.lessons} lessons · {track.duration}</p>
      <Link href={track.href} aria-label={`Start learning ${track.title}`} className="font-medium text-indigo-600">Start Learning</Link>
    </div>
  </article>
);
export const FeaturedLearningTracks = ({ tracks }: { tracks: Track[] }) => (
  <section aria-labelledby="tracks-heading" className="space-y-6">
    <div className="flex justify-between"><h2 id="tracks-heading" className="text-2xl font-bold">Featured Learning Tracks</h2><Link href="/resources/tracks">View All</Link></div>
    <div className="grid gap-6 lg:grid-cols-3">{tracks.map((track) => <LearningTrackCard key={track.href} track={track} />)}</div>
  </section>
);
