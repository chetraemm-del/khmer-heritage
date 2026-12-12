import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import StoryCard from "../components/StoryCard";
import latestArticles from "../data/latestArticles";
import stories from "../data/stories";
import articles from "../data/articles";

function Culture() {
  const [search, setSearch] = useState("");
  const allArticles = [...latestArticles, ...stories,...articles];
  const cultureArticles = allArticles.filter(
    (article) => article.category === "វប្បធម៌",
  );
  const filteredArticles = cultureArticles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <header className="relative overflow-hidden bg-heritage-primary px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="absolute inset-0 bg-[url('/images/angkor-wat-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-4xl ml-10">
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            វប្បធម៌ខ្មែរ
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            ស្វែងយល់ពីអត្តសញ្ញាណដ៏វិសេសវិសាលរបស់ជាតិខ្មែរ តាមរយៈប្រពៃណី
            ទំនៀមទម្លាប់ សិល្បៈ របាំ ម្ហូបអាហារ និងពិធីបុណ្យប្រពៃណី
            ដែលបានបន្សល់ទុកពីដូនតា និងបន្តថែរក្សារហូតមកដល់បច្ចុប្បន្ន។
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

export default Culture;
