import React from "react";
import { useBookmarks } from "../context/BookmarkContext";
import StoryCard from "../components/StoryCard";
import latestArticles from "../data/latestArticles";
import stories from "../data/stories";
import { CiBookmark } from "react-icons/ci";
import { Link } from "react-router-dom";
import articles from "../data/articles";

function SavedArticles() {
  const { bookmarks } = useBookmarks();
  const allArticles = [...latestArticles, ...stories,...articles];
  const savedArticles = allArticles.filter((article) =>
    bookmarks.includes(article.id),
  );

  return (
    <div>
      <header className="relative overflow-hidden bg-heritage-primary px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="absolute inset-0 bg-[url('/images/angkor-wat-hero.jpg')] bg-cover bg-center opacity-20" />

        <div className="relative mx-auto max-w-4xl ml-10">
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            អត្ថបទដែលបានរក្សាទុក
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            ប្រមូលផ្ដុំអត្ថបទដែលអ្នកចូលចិត្ត និងបានរក្សាទុកនៅទីនេះ។
            អ្នកអាចត្រឡប់មកអានអត្ថបទទាំងនោះម្ដងទៀត
            និងស្វែងយល់បន្ថែមពីប្រវត្តិសាស្ត្រ ស្ថាបត្យកម្ម
            និងវប្បធម៌ដ៏សម្បូរបែបរបស់កម្ពុជា។
          </p>
        </div>
      </header>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {savedArticles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CiBookmark className="text-6xl text-heritage-gold" />

              <h2 className="mt-4 text-xl font-bold text-heritage-primary">
                មិនទាន់មានអត្ថបទដែលបានរក្សាទុកទេ
              </h2>

              <p className="mt-3 max-w-md text-heritage-text leading-7">
                សូមស្វែងរកអត្ថបទដែលអ្នកចូលចិត្ត ហើយរក្សាទុក
                ដើម្បីអាចត្រឡប់មកអាននៅពេលក្រោយ។
              </p>

              <Link
                to="/articles"
                className="mt-6 rounded-md bg-heritage-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-heritage-accent"
              >
                ស្វែងរកអត្ថបទ
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {savedArticles.map((article) => (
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

export default SavedArticles;
