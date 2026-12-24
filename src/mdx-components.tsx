import LottiePlayer from "@/components/Lottie";
import LocdocArch from "@/components/LocdocArch";
import LocdocCICD from "@/components/LocdocCICD";
import Mermaid from "@/components/Mermaid";
import OptionArbArch from "@/components/OptionArbArch";
import PostCard from "@/components/PostCard";
import "katex/dist/katex.min.css";
import type { MDXComponents } from "mdx/types";
import { BlockMath, InlineMath } from "react-katex";

const joinClassName = (...values: Array<string | undefined>) =>
  values.filter(Boolean).join(" ");

export const mdxContentClassName = [
  "mdx-content",
  "[&_figure[data-rehype-pretty-code-figure]]:my-7",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:my-0",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:rounded-md",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:border",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:border-slate-300/80",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:bg-slate-100/90",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:px-5",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:py-4",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:text-slate-800",
  "[&_figure[data-rehype-pretty-code-figure]_pre]:overflow-x-auto",
  "dark:[&_figure[data-rehype-pretty-code-figure]_pre]:border-slate-700/55",
  "dark:[&_figure[data-rehype-pretty-code-figure]_pre]:bg-slate-950/92",
  "dark:[&_figure[data-rehype-pretty-code-figure]_pre]:text-slate-100",
  "[&_[data-rehype-pretty-code-title]]:mt-7",
  "[&_[data-rehype-pretty-code-title]]:-mb-4",
  "[&_[data-rehype-pretty-code-title]]:rounded-t-md",
  "[&_[data-rehype-pretty-code-title]]:border",
  "[&_[data-rehype-pretty-code-title]]:border-b-0",
  "[&_[data-rehype-pretty-code-title]]:border-slate-300/80",
  "[&_[data-rehype-pretty-code-title]]:bg-slate-200/70",
  "[&_[data-rehype-pretty-code-title]]:px-4",
  "[&_[data-rehype-pretty-code-title]]:py-3",
  "[&_[data-rehype-pretty-code-title]]:text-sm",
  "[&_[data-rehype-pretty-code-title]]:text-slate-700",
  "dark:[&_[data-rehype-pretty-code-title]]:border-slate-700/55",
  "dark:[&_[data-rehype-pretty-code-title]]:bg-slate-900/82",
  "dark:[&_[data-rehype-pretty-code-title]]:text-slate-200",
  "[&_[data-rehype-pretty-code-title]+pre]:rounded-t-none",
  "[&_figure[data-rehype-pretty-code-figure]_[data-line]]:mx-[-1rem]",
  "[&_figure[data-rehype-pretty-code-figure]_[data-line]]:block",
  "[&_figure[data-rehype-pretty-code-figure]_[data-line]]:px-4",
  "[&_figure[data-rehype-pretty-code-figure]_[data-highlighted-line]]:border-l-2",
  "[&_figure[data-rehype-pretty-code-figure]_[data-highlighted-line]]:border-sky-400",
  "[&_figure[data-rehype-pretty-code-figure]_[data-highlighted-line]]:bg-sky-400/15",
  "[&_figure[data-rehype-pretty-code-figure]_[data-highlighted-chars]]:rounded-sm",
  "[&_figure[data-rehype-pretty-code-figure]_[data-highlighted-chars]]:bg-sky-300/20",
  "[&_figure[data-rehype-pretty-code-figure]_[data-highlighted-chars]]:shadow-[0_0_0_0.2rem_rgba(125,211,252,0.2)]",
].join(" ");

export const meComponents: MDXComponents = {
  ul: (props) => <ul className="!m-0 !p-0" {...props} />,
  // eslint-disable-next-line
  img: (props) => <img className="my-2 rounded-lg" {...props} />,
  li: (props) => (
    <li
      className="!mb-2 !list-none !text-sm text-slate-600 dark:!text-slate-400"
      {...props}
    />
  ),
  a: (props) => (
    <a
      className="!text-sm text-slate-950 underline underline-offset-3 hover:no-underline dark:text-white"
      {...props}
    />
  ),
};

export const mdxComponents: MDXComponents = {
  pre: (props) => (
    <pre
      className={joinClassName(
        "my-7 overflow-x-auto rounded-md border border-slate-300/80 bg-slate-100/90 px-5 py-4 text-slate-800 dark:border-slate-700/55 dark:bg-slate-950/92 dark:text-slate-100",
        props.className,
      )}
      {...props}
    />
  ),
  code: (props) => {
    const isBlockCode = Boolean(props.style);

    return (
      <code
        className={joinClassName(
          isBlockCode
            ? "grid min-w-max bg-transparent p-0 text-[0.92rem] leading-7"
            : "rounded-md bg-slate-100/60 p-1 text-sm text-slate-800 dark:bg-slate-900/50 dark:text-slate-100",
          props.className,
        )}
        {...props}
      />
    );
  },
  figcaption: (props) => (
    <figcaption
      className="mb-6 text-center text-sm text-slate-400 italic dark:!text-slate-500 [&>p]:!text-inherit"
      {...props}
    />
  ),
  // Tables
  table: (props) => (
    <div className="my-6 w-[calc(100vw-2rem)] max-w-full overflow-x-auto">
      <div className="align-middle">
        <table
          className="border-collapse text-sm"
          style={{ minWidth: "600px" }} // <-- pick a sensible min width
          {...props}
        />
      </div>
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-slate-400 px-3 py-2 text-left font-medium whitespace-nowrap dark:border-slate-600"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-slate-300 px-3 py-1 whitespace-nowrap text-slate-600 dark:border-slate-800 dark:text-slate-300"
      {...props}
    />
  ),

  // Headings
  h1: (props) => (
    <h1
      className="!mt-12 !mb-8 text-3xl leading-[1.3] font-medium"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="!mt-10 !mb-4 text-2xl leading-[1.35] font-medium"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="!mt-10 !mb-6 text-xl leading-[1.4] font-medium" {...props} />
  ),
  h4: (props) => (
    <h4 className="!mb-2 text-lg leading-[1.45] font-medium" {...props} />
  ),

  // Paragraphs
  p: (props) => (
    <p
      className="mb-[1.1em] !leading-[1.85rem] text-slate-500 dark:!text-slate-400"
      {...props}
    />
  ),

  // Links
  a: (props) => (
    <a
      className="text-base text-slate-950 underline underline-offset-3 hover:no-underline dark:text-slate-200"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),

  // Lists
  ul: (props) => (
    <ul className="mb-[1.25em] list-inside list-disc pl-[1em]" {...props} />
  ),
  li: (props) => (
    <li
      className="list-inside list-disc text-base font-normal text-slate-500 dark:!text-slate-400 [&>*]:inline"
      {...props}
    />
  ),
  strong: (props) => (
    <strong
      className="font-semibold text-slate-700 dark:text-slate-200"
      {...props}
    />
  ),
  // eslint-disable-next-line
  img: (props) => <img className="mt-8 rounded-lg" {...props} />,
  PostCard,
  LottiePlayer,
  LocdocArch,
  LocdocCICD,
  Mermaid,
  OptionArbArch,
  BlockMath: (props) => (
    <div className="my-6">
      <BlockMath {...props} />
    </div>
  ),
  InlineMath,
};
