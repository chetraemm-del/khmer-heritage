import { Link, useParams } from "react-router-dom";
import latestArticles from "../data/latestArticles";
import stories from "../data/stories";
import { useBookmarks } from "../context/BookmarkContext";
import { CiBookmark, CiBookmarkCheck } from "react-icons/ci";
import StoryCard from "../components/StoryCard";

function ArticleDetail() {
  const { id } = useParams();
  const allArticles = [...latestArticles, ...stories];
  const article = allArticles.find((item) => item.id === Number(id));
  const relatedArticles = article
  ? allArticles.filter(
      (ar) => ar.category === article.category && ar.id !== article.id
    )
  : [];
  const { bookmarks, addBookmark, removeBookmark } = useBookmarks();
  const isBookmarked = article ? bookmarks.includes(article.id) : false;

  const handleBookmark = () => {
    if (isBookmarked) {
      removeBookmark(article.id);
    } else {
      addBookmark(article.id);
    }
  };
  if (!article) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-bold text-heritage-primary">
          រកមិនឃើញអត្ថបទនេះទេ
        </h1>
        <p className="mt-3 text-heritage-text">
          អត្ថបទដែលអ្នកកំពុងស្វែងរកមិនមានទេ ឬត្រូវបានដកចេញ។
        </p>
        <Link
          to="/articles"
          className="mt-6 rounded-md bg-heritage-accent px-5 py-3 font-semibold text-white transition-colors hover:bg-heritage-primary"
        >
          ត្រឡប់ទៅអត្ថបទ
        </Link>
      </section>
    );
  }

  return (
    <article>
      <header className="relative overflow-hidden bg-heritage-primary px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="absolute inset-0 bg-[url('/images/angkor-wat-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-4xl ml-10">
          <Link
            to="/articles"
            className="inline-block text-sm text-white/80 transition-colors hover:text-heritage-gold"
          >
            ← អត្ថបទទាំងអស់
          </Link>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            {article.excerpt}
          </p>
          <button
            onClick={handleBookmark}
            aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
            title={isBookmarked ? "Remove bookmark" : "Add bookmark"}
            className={`mt-3 flex items-center justify-center rounded-full p-2 text-2xl transition-colors duration-300 ${
              isBookmarked
                ? "bg-red-100 text-red-600 hover:bg-red-200"
                : "bg-heritage-gold text-heritage-primary hover:bg-heritage-primary hover:text-white"
            }`}
          >
            {isBookmarked ? <CiBookmarkCheck /> : <CiBookmark />}
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12 md:py-16 lg:px-10">
        <figure>
          <img
            src={article.image}
            alt={article.title}
            className=" w-full rounded-xl object-cover shadow-md"
          />
          <figcaption className="mt-3 text-center text-sm text-gray-600">
            រូបភាព៖ {article.title}
          </figcaption>
        </figure>

        <section>
          <h2 className="text-2xl font-bold text-heritage-primary">
            សេចក្ដីពិពណ៌នា
          </h2>
          <p className="mt-4 whitespace-pre-line text-base leading-8 text-heritage-text">
            {article.description}
          </p>
        </section>
      </div>
      <div>
        <section className="py-1 px-3 sm:px-6 max-w-7xl mx-auto mb-50">
        <div className="max-w-7xl mx-auto px-0 md:px-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8">អត្ថបទស្រដៀងគ្នា</h1>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {relatedArticles.map((article) => (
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
      </div>
    </section>
      </div>
    </article>
  );
}

export default ArticleDetail;
