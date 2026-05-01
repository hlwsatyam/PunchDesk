import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, User } from 'lucide-react';
import { getAllPosts } from '@/lib/blog-data';
import { format } from 'date-fns';

export const metadata = {
  title: 'Blog — Field Sales Insights & Product Updates',
  description: 'Insights on field team management, lead capture, sales automation, and product updates from PunchDesk.',
  alternates: { canonical: 'https://punchdesk.tech/blog' },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div className="relative pt-32 pb-20">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <span className="text-primary">The PunchDesk Blog</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Field sales, <span className="text-gradient-yellow">decoded</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Playbooks, case studies, and product updates for teams building modern field operations.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
              <article className="glass rounded-2xl overflow-hidden h-full flex flex-col hover:border-primary/30 transition-all hover:-translate-y-1">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={p.cover} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">{t}</span>
                    ))}
                  </div>
                  <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">{p.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">{p.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {p.author}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {format(new Date(p.date), 'MMM d, yyyy')}</span>
                    <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {p.readingTime}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
