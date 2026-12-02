import type { BlogPost } from "@/constants/blog";
import styles from "./blog.module.css";

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function PostMeta({ post }: { post: BlogPost }) {
  const words = post.content.join(" ").match(/\S+/g)?.length ?? 0;
  const minutes = Math.max(1, Math.ceil(words / 220));

  return (
    <div className={styles.meta}>
      <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
      <span aria-hidden="true">·</span>
      <span>{minutes} min read</span>
    </div>
  );
}
