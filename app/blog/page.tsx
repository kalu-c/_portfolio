import { posts } from "@/constants/blog";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "./blog.module.css";
import PostMeta from "./post-meta";

export default function BlogPage() {
  const [featured, ...olderPosts] = posts;

  return (
    <div className={styles.container}>
      <header className={styles.intro}>
        <p className={styles.kicker}>The blog</p>
        <h1 className={styles.display}>Notes on <em>making things.</em></h1>
        <p className={styles.introCopy}>
          I’m Kalu. I write about design, code, and the small decisions that shape what we build.
        </p>
      </header>

      {featured && (
        <section aria-labelledby="latest-post">
          <Link href={`/blog/${featured.slug}`} className={styles.feature}>
            <div className={styles.featureCopy}>
              <p className={styles.kicker}>Latest post</p>
              <h2 id="latest-post" className={styles.display}>{featured.title}</h2>
              <p className={styles.summary}>{featured.excerpt}</p>
              <PostMeta post={featured} />
              <span className={styles.readLink}>
                Read article <ArrowRight aria-hidden="true" size={17} />
              </span>
            </div>
            <div className={styles.featureImage}>
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="(min-width: 1100px) 620px, (min-width: 768px) 55vw, 100vw"
                preload
              />
            </div>
          </Link>
        </section>
      )}

      {olderPosts.length > 0 && (
        <section className={styles.archive} aria-labelledby="more-to-read">
          <h2 id="more-to-read" className={styles.display}>More to read</h2>
          <div className={styles.postGrid}>
            {olderPosts.map((post) => (
              <article key={post.slug}>
                <Link href={`/blog/${post.slug}`} className={styles.postCard}>
                  <div className={styles.cardImage}>
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 1100px) 510px, (min-width: 640px) 46vw, 100vw"
                    />
                  </div>
                  <div className={styles.cardCopy}>
                    <p className={styles.kicker}>{post.category}</p>
                    <h3 className={styles.display}>{post.title}</h3>
                    <p className={styles.summary}>{post.excerpt}</p>
                    <div className={styles.cardFooter}>
                      <PostMeta post={post} />
                      <ArrowRight aria-hidden="true" size={19} />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
