import { ContentWithFilters } from "@/app/work/page";
import { allPosts } from "contentlayer/generated";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { tech?: string };
}) {
  const projects = allPosts.filter((post) => post._type === "blog");
  const { tech } = await searchParams;

  return <ContentWithFilters projects={projects} tech={tech} />;
}
