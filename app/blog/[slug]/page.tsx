import { Button } from "@/components/ui/button";
import { posts } from "@/constants/blog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostMeta from "../post-meta";

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return {
    title: `${post.title} — KALU`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const next = posts[posts.indexOf(post) + 1] ?? posts[0];

  return (
    <div className="mx-auto max-w-4xl px-2 pb-20 pt-24 sm:px-5 md:pb-32 md:pt-28">
      <Button asChild variant="outline" className="min-h-11 rounded-full">
        <Link href="/blog"><ArrowLeft aria-hidden="true" /> All posts</Link>
      </Button>

      <article>
        <header className="mx-auto mt-8 max-w-2xl md:mt-12">
          <p className="text-sm font-medium text-muted-dark">{post.category}</p>
          <h1 className="mt-3 text-pretty font-korium text-[clamp(3.25rem,7vw,6.5rem)] leading-none">
            {post.title}
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-dark sm:text-xl">
            {post.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-sm font-medium">Endekalu Zemenu</span>
            <PostMeta post={post} />
          </div>
        </header>

        <div className="mt-8 rounded-2xl border bg-card p-2.5 md:mt-10">
          <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted sm:aspect-[2/1]">
            <Image src={post.image} alt="" fill className="object-cover" sizes="(min-width: 1024px) 830px, 100vw" preload />
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-2xl space-y-6 md:mt-12">
          {post.content.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-[1.75] md:text-xl md:leading-[1.75]">{paragraph}</p>
          ))}
        </div>
      </article>

      {next && next !== post && (
        <nav className="mx-auto mt-12 max-w-2xl md:mt-16" aria-label="Continue reading">
          <Link
            href={`/blog/${next.slug}`}
            className="flex items-center justify-between gap-4 rounded-2xl border bg-card p-4 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none sm:p-5"
          >
            <div>
              <p className="text-sm text-muted-dark">Read next</p>
              <p className="mt-1 text-xl font-medium leading-tight">{next.title}</p>
            </div>
            <span className="grid size-9 shrink-0 place-items-center rounded-full border" aria-hidden="true">
              <ArrowRight size={17} />
            </span>
          </Link>
        </nav>
      )}
    </div>
  );
}
