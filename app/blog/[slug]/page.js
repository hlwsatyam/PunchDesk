import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, ArrowLeft, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAllPosts, getPostBySlug, getRelatedPosts, extractToc, renderMarkdownToHtml } from '@/lib/blog-data';
import { format } from 'date-fns';

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `https://punchdesk.tech/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: post.cover, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export default function BlogPost({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();
  const related = getRelatedPosts(params.slug);
  const toc = extractToc(post.content);
  const html = renderMarkdownToHtml(post.content);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: post.cover,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'PunchDesk', logo: { '@type': 'ImageObject', url: 'https://punchdesk.tech/logo.png' } },
    mainEntityOfPage: `https://punchdesk.tech/blog/${post.slug}`,
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://punchdesk.tech' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://punchdesk.tech/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://punchdesk.tech/blog/${post.slug}` },
    ],
  };

  return (
    <article className="relative pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>

        <div className="mt-6 grid lg:grid-cols-[1fr_280px] gap-12">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">{t}</span>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">{post.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><User className="h-4 w-4 text-primary" /> {post.author}</span>
              <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> {format(new Date(post.date), 'MMMM d, yyyy')}</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {post.readingTime}</span>
            </div>

            <div className="mt-8 relative aspect-[16/9] rounded-2xl overflow-hidden glass-strong">
              <Image src={post.cover} alt={post.title} fill className="object-cover" priority />
            </div>

            <div className="mt-12 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: html }} />

            <div className="mt-16 pt-8 border-t border-white/[0.08] flex items-center justify-between flex-wrap gap-4">
              <p className="text-sm text-muted-foreground">Share this article</p>
              <Button variant="outline" className="glass border-white/15"><Share2 className="h-4 w-4 mr-2" /> Share</Button>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start space-y-8">
            {toc.length > 0 && (
              <div className="glass rounded-2xl p-6">
                <h3 className="text-sm font-semibold mb-4 text-primary">On this page</h3>
                <ul className="space-y-2 text-sm">
                  {toc.map((t) => (
                    <li key={t.id} className={t.level === 3 ? 'pl-4' : ''}>
                      <a href={`#${t.id}`} className="text-muted-foreground hover:text-primary transition-colors block py-0.5">
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {related.length > 0 && (
              <div className="glass rounded-2xl p-6">
                <h3 className="text-sm font-semibold mb-4 text-primary">Related reads</h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/blog/${r.slug}`} className="block group">
                      <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">{r.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{r.readingTime}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
