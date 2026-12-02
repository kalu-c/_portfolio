import { posts } from "@/constants/blog";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PostMeta from "./post-meta";

const cardClassName = "group grid gap-4 rounded-2xl border bg-card p-2.5 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none";
const coverClassName = "object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]";

export default function BlogPage() {
  const [featured, ...olderPosts] = posts;

  return (
    <div className="mx-auto max-w-7xl pb-20 pt-28 md:px-10 md:pb-32 md:pt-36">
      <header className="mb-8 px-2 md:mb-10 md:px-0">
        <h1 className="text-balance font-korium text-[clamp(3.5rem,9vw,8rem)] leading-none">
          Notes on making things.
        </h1>
        <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted-dark">
          I’m Kalu. I write about design, code, and the small decisions that shape what we build.
        </p>
      </header>

      {featured && (
        <section aria-labelledby="latest-post">
          <Link href={`/blog/${featured.slug}`} className={`${cardClassName} md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]`}>
            <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted md:aspect-auto md:min-h-80">
              <Image
                src={featured.image}
                alt=""
                fill
                className={coverClassName}
                sizes="(min-width: 1280px) 42vw, (min-width: 768px) 50vw, 100vw"
                preload
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-4 px-3 pb-3 md:p-5 lg:p-8">
              <p className="text-sm font-medium text-muted-dark">Latest post</p>
              <h2 id="latest-post" className="text-pretty text-3xl font-semibold leading-tight tracking-tight lg:text-4xl">
                {featured.title}
              </h2>
              <p className="max-w-prose text-pretty leading-relaxed text-muted-dark">{featured.excerpt}</p>
              <PostMeta post={featured} />
              <span className="inline-flex min-h-9 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground">
                Read article <ArrowRight aria-hidden="true" size={17} />
              </span>
            </div>
          </Link>
        </section>
      )}

      {olderPosts.length > 0 && (
        <section className="mt-16 md:mt-24" aria-labelledby="more-to-read">
          <h2 id="more-to-read" className="mb-6 px-2 font-korium text-[clamp(3rem,2.5714rem+2.1429vw,4.5rem)] leading-none md:px-0">
            More to read
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {olderPosts.map((post) => (
              <article key={post.slug} className="h-full">
                <Link href={`/blog/${post.slug}`} className={`${cardClassName} h-full grid-rows-[auto_1fr]`}>
                  <div className="relative aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      className={coverClassName}
                      sizes="(min-width: 1280px) 38vw, (min-width: 640px) 46vw, 100vw"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-2 pb-2">
                    <div className="flex h-full flex-col gap-2">
                      <p className="text-sm text-muted-dark">{post.category}</p>
                      <h3 className="text-xl font-medium leading-tight">{post.title}</h3>
                      <p className="max-w-prose text-sm leading-relaxed text-muted-dark">{post.excerpt}</p>
                      <div className="mt-auto pt-2"><PostMeta post={post} /></div>
                    </div>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border" aria-hidden="true">
                      <ArrowRight size={17} />
                    </span>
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
