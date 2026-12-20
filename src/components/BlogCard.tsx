import Link from "next/link";
import SpriteIcon from "@/components/SpriteIcon";

export type BlogCardPost = {
  slug: string;
  categorySlug: string;
  title: string;
  date: string;
  coverImage?: string;
  coverAlt?: string;
};

type BlogCardProps = {
  post: BlogCardPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  const postHref = `/blog/${post.categorySlug}/${post.slug}`;

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={postHref}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 block"
      >
        {post.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt={post.coverAlt ?? post.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        )}
      </Link>

      <h3 className="mt-4 text-[1.0625rem] sm:text-lg font-semibold leading-snug tracking-tight text-slate-900 line-clamp-2 transition-colors group-hover:text-[#0055DA]">
        <Link href={postHref}>{post.title}</Link>
      </h3>

      <div className="mt-auto pt-3 flex items-center gap-5 text-[0.8125rem]">
        <time className="text-slate-500 font-normal">{post.date}</time>
        <Link
          href={postHref}
          className="inline-flex items-center gap-1.5 font-medium text-slate-900 transition-colors group-hover:text-[#0055DA]"
        >
          <span>Read More</span>
          <SpriteIcon
            id="arrow-right"
            className="h-3.5 w-3.5 text-[#0055DA] transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
