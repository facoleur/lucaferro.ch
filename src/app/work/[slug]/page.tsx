import { Article } from "@/components/Article";
import PostCard from "@/components/PostCard";
import { getPost, getPostMetadata } from "@/lib/posts";
import { allPosts } from "contentlayer/generated";
import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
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
  return (
    <Article post={post}>
      <SuggestedPosts type={post._type} />
    </Article>
  );
};

const SuggestedPosts = ({ type }: { type?: string }) => {
  const locale = useLocale();

  const localePost = allPosts.filter((post) => post.url.endsWith(locale));

  const post1 = localePost
    .filter((post) => !type || post._type === type)
    .sort(() => 0.5 - Math.random())
    .slice(0, 1);

  const post2 = localePost
    .filter((post) => !type || post._type === type)
    .filter((post) => post._id !== post1[0]._id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 1);

  const t = useTranslations();

  return (
    <div className="mt-20 flex flex-col">
      <h3 className="mt-12 mb-6">{t("suggestedPost")}</h3>
      {[post1[0], post2[0]].map((post) => (
        <PostCard key={post._id} url={post.url.slice(0, -3)} />
      ))}
    </div>
  );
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
