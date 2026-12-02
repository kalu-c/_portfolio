import { posts } from "@/constants/blog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../blog.module.css";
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
    <div className={`${styles.container} ${styles.articlePage}`}>
      <Link href="/blog" className={styles.backLink}>
        <ArrowLeft aria-hidden="true" size={16} /> All posts
      </Link>

      <article>
        <header className={styles.articleHeader}>
          <p className={styles.kicker}>{post.category}</p>
          <h1 className={styles.display}>{post.title}</h1>
          <p className={styles.lede}>{post.excerpt}</p>
          <div className={styles.byline}>
            <span>Endekalu Zemenu</span>
            <PostMeta post={post} />
          </div>
        </header>

        <div className={styles.articleImage}>
          <Image src={post.image} alt="" fill sizes="(min-width: 900px) 820px, 100vw" preload />
        </div>

        <div className={styles.articleBody}>
          {post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>

      {next && next !== post && (
        <nav className={styles.continueReading} aria-label="Continue reading">
          <p className={styles.kicker}>Read next</p>
          <Link href={`/blog/${next.slug}`} className={styles.nextLink}>
            <span className={styles.display}>{next.title}</span>
            <ArrowRight aria-hidden="true" size={22} />
          </Link>
        </nav>
      )}
    </div>
  );
}
