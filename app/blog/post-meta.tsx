import type { BlogPost } from "@/constants/blog";

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function PostMeta({ post }: { post: BlogPost }) {
  const words = post.content.join(" ").match(/\S+/g)?.length ?? 0;
  const minutes = Math.max(1, Math.ceil(words / 220));

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-dark">
      <time className="text-sm" dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
      <span className="text-sm" aria-hidden="true">·</span>
      <span className="text-sm">{minutes} min read</span>
    </div>
  );
}
