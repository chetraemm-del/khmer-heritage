import { Link, useParams } from 'react-router-dom'
import latestArticles from '../data/latestArticles'
import stories from '../data/stories'
import { useBookmarks } from '../context/BookmarkContext'

function ArticleDetail() {
  const { id } = useParams()
  const allArticles = [...latestArticles, ...stories]
  const article = allArticles.find((item) => item.id === Number(id))
  const { bookmarks, addBookmark, removeBookmark } = useBookmarks()
  const isBookmarked = article
  ? bookmarks.includes(article.id)
  : false

const handleBookmark = () => {
  if (isBookmarked) {
    removeBookmark(article.id)
  } else {
    addBookmark(article.id)
  }
}
  if (!article) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-bold text-heritage-primary">រកមិនឃើញអត្ថបទនេះទេ</h1>
        <p className="mt-3 text-heritage-text">អត្ថបទដែលអ្នកកំពុងស្វែងរកមិនមានទេ ឬត្រូវបានដកចេញ។</p>
        <Link
          to="/articles"
          className="mt-6 rounded-md bg-heritage-accent px-5 py-3 font-semibold text-white transition-colors hover:bg-heritage-primary"
        >
          ត្រឡប់ទៅអត្ថបទ
        </Link>
      </section>
    )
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
  className={`mt-3 w-auto px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-base rounded-md ${isBookmarked ? "bg-red-600 text-white" : "bg-heritage-gold text-white"}`}
>
  {isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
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
          <h2 className="text-2xl font-bold text-heritage-primary">សេចក្ដីពិពណ៌នា</h2>
          <p className="mt-4 whitespace-pre-line text-base leading-8 text-heritage-text">
            {article.description}
          </p>
        </section>
      </div>
    </article>
  )
}

export default ArticleDetail
