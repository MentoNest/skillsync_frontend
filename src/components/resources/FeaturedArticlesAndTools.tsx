import type { ReactNode } from 'react';
import Link from 'next/link';

export type Article = { category: string; title: string; author: string; readTime: string; href: string };
export type Tool = { icon: ReactNode; title: string; description: string; buttonText: string; href: string; className?: string };

export const ArticleListItem = ({ category, title, author, readTime, href }: Article) => (
  <li><Link href={href} className="flex items-center justify-between gap-4 p-4 hover:bg-gray-50">
    <span><span className="text-xs text-indigo-600">{category}</span><span className="block font-semibold">{title}</span><span className="text-sm text-gray-500">{author} · {readTime}</span></span>
    <span aria-hidden="true">→</span>
  </Link></li>
);
export const FeaturedArticles = ({ articles }: { articles: Article[] }) => (
  <section aria-labelledby="articles-heading" className="space-y-4">
    <div className="flex justify-between"><h2 id="articles-heading" className="text-2xl font-bold">Featured Articles</h2><Link href="/resources/articles">View All</Link></div>
    <ul className="divide-y rounded-xl border">{articles.map((article) => <ArticleListItem key={article.href} {...article} />)}</ul>
  </section>
);
export const LargeToolCard = ({ icon, title, description, buttonText, href, className = 'from-indigo-600 to-purple-600' }: Tool) => (
  <article className={`space-y-3 rounded-2xl bg-gradient-to-r p-8 text-white ${className}`}>
    {icon}<h3 className="text-xl font-bold">{title}</h3><p>{description}</p>
    <Link href={href} className="inline-block rounded-lg bg-white px-4 py-2 font-medium text-gray-900">{buttonText}</Link>
  </article>
);
export const ToolsAndTemplates = ({ resumeHref, plannerHref }: { resumeHref: string; plannerHref: string }) => (
  <section aria-label="Tools and templates" className="grid gap-6 md:grid-cols-2">
    <LargeToolCard icon={<span aria-hidden="true">📄</span>} title="Resume Builder" description="Create a professional resume." buttonText="Build Resume" href={resumeHref} />
    <LargeToolCard icon={<span aria-hidden="true">🧭</span>} title="Career Planner" description="Map out your next career steps." buttonText="Plan Career" href={plannerHref} className="from-emerald-600 to-teal-600" />
  </section>
);
