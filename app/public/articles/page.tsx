
import ArticlesHero from "@/components/articles/ArticlesHero";
import ArticlesList from "@/components/articles/ArticlesList";
import { articles } from "../../data/articles";

type ArticlesPageProps = {
  searchParams: Promise<{
    search?: string;
  }>;
};

export default async function ArticlesPage({
  searchParams,
}: ArticlesPageProps) {
  const params = await searchParams;
  const search = params.search?.trim().toLowerCase() || "";

  const filteredArticles = articles.filter((article) => {
    const searchableText = [
      article.title,
      article.category,
      article.excerpt,
    ].join(" ").toLowerCase();

    return searchableText.includes(search);
  });

  return (
    <>
      <ArticlesHero />

      <ArticlesList articles={filteredArticles} />
    </>
  );
}
