import { MDXRenderer } from "@/components/MDXRenderer";
import { Posts } from "@/components/Posts";
import { meComponents } from "@/mdx-components";
import { allPosts } from "contentlayer/generated";
import { CandlestickChart, Database, Server } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations();

  const locale = useLocale();

  const featured = [
    "option-arbitrage",
    "locdoc",
    "syncai",
    "g5",
    "concord",
    "mipasa",
  ];

  const featuredProjects = allPosts.filter(
    (post) =>
      post._type === "project" &&
      featured.includes(post._raw.sourceFileName.split(".")[0]) &&
      post.url.endsWith(locale),
  );

  featuredProjects.sort(
    (a, b) =>
      featured.indexOf(a._raw.sourceFileName.split(".")[0]) -
      featured.indexOf(b._raw.sourceFileName.split(".")[0]),
  );

  const me = allPosts.find(
    (post) => post.title === "me" && post.url.endsWith(locale),
  );

  return (
    <>
      <div className="grid sm:grid-cols-[1fr_4fr_1fr]">
        <div></div>
        <div className="space-y-24">
          <div>
            <h2 className="text-center text-5xl!">{t("rooted1")}</h2>
            <h2 className="m-auto flex w-full text-center text-xl! font-normal! text-slate-400">
              {t("rooted2")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { key: "softwareSystems", Icon: Server },
              { key: "dataAi", Icon: Database },
              { key: "tradingDefi", Icon: CandlestickChart },
            ].map(({ key, Icon }) => (
              <div key={key} className="flex flex-col gap-2">
                <Icon className="h-5 w-5 text-slate-600" />
                <h4 className="!m-0 text-lg font-semibold">
                  {t(`home.whatIDo.${key}.title`)}
                </h4>
                <p className="!m-0 text-sm text-gray-600">
                  {t(`home.whatIDo.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h3>{t("projects.title")}</h3>
            <Posts publications={featuredProjects} preserveOrder />
          </div>

          <div>
            {me && (
              <MDXRenderer content={me.body.code} components={meComponents} />
            )}
          </div>
        </div>
        <div></div>
      </div>
    </>
  );
}
