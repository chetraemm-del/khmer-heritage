import React, { useState } from "react";
import StoryCard from "../components/StoryCard";
import latestArticles from "../data/latestArticles";
import stories from "../data/stories";
import { FaSearch } from "react-icons/fa";
import articles from "../data/articles";

function Temple() {
  const [search, setSearch] = useState("");
  const allArticles = [...latestArticles, ...stories,...articles];
  const templeArticles = allArticles.filter(
    (article) => article.category === "ប្រាសាទបុរាណ",
  );
  const filteredArticles = templeArticles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <header className="relative overflow-hidden bg-heritage-primary px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="absolute inset-0 bg-[url('/images/angkor-wat-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-4xl ml-10">
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            ប្រាសាទបុរាណ
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            ប្រាសាទបុរាណខ្មែរជាសម្បត្តិបេតិកភណ្ឌដ៏មានតម្លៃ ដែលបង្ហាញពីភាពរុងរឿងនៃអរិយធម៌ សិល្បៈ និងជំនឿរបស់ដូនតា។ សូមស្វែងយល់ពីប្រាសាទដ៏អស្ចារ្យ ដូចជា អង្គរវត្ត បាយ័ន និងប្រាសាទបុរាណជាច្រើនទៀតនៅទូទាំងប្រទេសកម្ពុជា។
          </p>
        </div>
      </header>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <label htmlFor="article-search" className="sr-only">
              ស្វែងរកអត្ថបទ
            </label>
            <div className="flex sm:w-240 items-center rounded-xl border border-gray-300 bg-white shadow-sm transition focus-within:border-heritage-gold focus-within:ring-2 focus-within:ring-heritage-gold/25 ">
              <FaSearch
                aria-hidden="true"
                className="ml-4 shrink-0 text-heritage-primary/70"
              />
              <input
                id="article-search"
                className="w-full rounded-xl border-0 bg-transparent px-4 py-3 text-heritage-text outline-none placeholder:text-gray-400 focus:ring-0"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ស្វែងរកអត្ថបទ..."
              />
            </div>
          </div>
          {filteredArticles.length === 0 ? (
            <p className="text-center text-heritage-text">
              គ្មានអត្ថបទដែលត្រូវនឹងពាក្យស្វែងរករបស់អ្នកទេ។
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {filteredArticles.map((article) => (
                <StoryCard
                  key={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  image={article.image}
                  category={article.category}
                  className="object-top"
                  compact
                  id={article.id}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Temple;
