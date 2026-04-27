import { mdxComponents, mdxContentClassName } from "@/mdx-components";
import { MDXComponents } from "mdx/types";
import { useMDXComponent } from "next-contentlayer2/hooks";

export const MDXRenderer = ({
  content,
  components,
  className,
}: {
  content: string;
  components?: MDXComponents;
  className?: string;
}) => {
  const MDXContent = useMDXComponent(content);

  return (
    <div className={[mdxContentClassName, className].filter(Boolean).join(" ")}>
      <MDXContent components={{ ...mdxComponents, ...components }} />
    </div>
  );
};
