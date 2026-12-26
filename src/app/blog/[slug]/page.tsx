import { Article } from "@/components/Article";
import { getPost, getPostMetadata } from "@/lib/posts";
import { allPosts } from "contentlayer/generated";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getPostMetadata(slug, await getLocale());
}

export const Page = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const locale = await getLocale();

  const post = getPost(slug, locale);

  if (!post) {
    return notFound();
  }

  return <Article post={post} />;
};

export async function generateStaticParams() {
  const slugs = allPosts.map((post) => {
    const fileName = post._raw.sourceFileName.replace(/\.mdx?$/, ""); // e.g. why42.en
    return fileName.replace(/\.(en|fr)$/, ""); // strip locale
  });

  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default Page;
