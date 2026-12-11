import React from "react";
import stories from "../data/stories";
import StoryCard from "../components/StoryCard";
import latestArticles from "../data/latestArticles";
import { FaSearch } from "react-icons/fa";

function Articles() {
  const allArticles = [...latestArticles, ...stories];
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("ទាំងអស់");
  const filteredArticles = allArticles.filter((article) => {
  const matchesSearch = article.title
    .toLowerCase()
    .includes(search.toLowerCase())

  const matchesCategory =
    category === "ទាំងអស់" || article.category === category

  return matchesSearch && matchesCategory
})
  
  return (
    <div>
      <header className="relative overflow-hidden bg-heritage-primary px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="absolute inset-0 bg-[url('/images/angkor-wat-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-4xl ml-10">
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            អត្ថបទទាំងអស់
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            ស្វែងយល់ពីអត្ថបទថ្មីៗ
            និងអត្ថបទពិសេសដែលបង្ហាញពីប្រវត្តិសាស្ត្រដ៏រុងរឿង
            ស្ថាបត្យកម្មប្រាសាទបុរាណ និងវប្បធម៌ដ៏សម្បូរបែបរបស់កម្ពុជា។
            ស្វែងរកចំណេះដឹង និងស្វែងយល់ពីតម្លៃនៃមរតកដូនតាខ្មែរ
            ដែលបន្សល់ទុកសម្រាប់មនុស្សជំនាន់ក្រោយ។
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
            <div>
              <label htmlFor="article-category" className="sr-only">
                ជ្រើសរើសប្រភេទអត្ថបទ
              </label>
              <select
                id="article-category"
                className="rounded-xl border border-gray-300 bg-white py-3 px-4 text-heritage-text outline-none focus:ring-2 focus:ring-heritage-gold/25"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="ទាំងអស់">ទាំងអស់</option>
                <option value="ប្រាសាទបុរាណ">ប្រាសាទបុរាណ</option>
                <option value="វប្បធម៌">វប្បធម៌</option>
                <option value="សិល្បៈ">សិល្បៈ</option>
                <option value="ប្រពៃណី">ប្រពៃណី</option>
              </select>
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

export default Articles;
