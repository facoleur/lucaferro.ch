import { MDXRenderer } from "@/components/MDXRenderer";
import { PostToc } from "@/components/PostTOC";
import { Post } from "contentlayer/generated";
import { useLocale } from "next-intl";

export const Article = ({
  post,
  children,
}: {
  post: Post;
  children?: React.ReactNode;
}) => {
  const locale = useLocale();

  return (
    <div className="grid grid-cols-1 gap-0 sm:grid-cols-[1fr_4fr_1fr] sm:gap-12">
      <aside className="hidden sm:block">
        <div className="sticky top-4 w-fit pt-4">
          <PostToc code={post.body.raw} />
        </div>
      </aside>
      <article className="mx-auto max-w-2xl pt-4">
        <div className="flex flex-col gap-2 !text-sm">
          <div className="flex flex-row items-center justify-between gap-2">
            <p className="!mb-0 !leading-none">
              {new Date(post.date).toLocaleDateString(locale, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <div className="flex flex-row gap-1">
              {post.technologies &&
                post.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white px-[4px] py-[1px] text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  >
                    {tech}
                  </span>
                ))}
            </div>
          </div>
          <h1 className="mt-6 mb-12">{post.title}</h1>
        </div>
        <MDXRenderer content={post.body.code} />
        {children}
      </article>
    </div>
  );
};
