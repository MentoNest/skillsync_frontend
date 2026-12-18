import Image from 'next/image';

type ResourceImageProps = { src: string; alt: string; priority?: boolean };

/** Fixed-ratio image: reserves its space and lazy-loads unless `priority` is set. */
export default function ResourceImage({ src, alt, priority = false }: ResourceImageProps) {
  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl">
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
    </div>
  );
}
