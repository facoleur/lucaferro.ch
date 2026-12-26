import { allPosts } from "contentlayer/generated";
import type { Metadata } from "next";

export const siteName = "Luca Ferro";
export const siteDescription =
  "Luca Ferro is a software & data engineer: data pipelines, LLM agents, and real-time trading systems.";
export const defaultOgImage = "/assets/me.jpg";

export const getPost = (slug: string, locale: string) =>
  allPosts.find(
    (post) =>
      post._raw.sourceFileName.replace(/\.mdx?$/, "") === `${slug}.${locale}`,
  );

export const getPostMetadata = (slug: string, locale: string): Metadata => {
  const post = getPost(slug, locale);
  if (!post) return {};

  const description = post.snippet || siteDescription;
  // Link previews (LinkedIn, Slack, WhatsApp...) don't render SVG images.
  const image =
    post.featured && /\.(png|jpe?g)$/i.test(post.featured)
      ? post.featured
      : defaultOgImage;

  return {
    title: post.title,
    description,
    openGraph: {
      type: "article",
      siteName,
      title: post.title,
      description,
      // ?lang= keeps the preview and the shared link in the same language.
      url: `${post.url.replace(/\.(en|fr)$/, "")}?lang=${locale}`,
      locale,
      publishedTime: post.date,
      images: [{ url: image, alt: post.title }],
    },
  };
};
