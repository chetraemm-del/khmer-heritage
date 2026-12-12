import React from "react";
import { useNavigate } from "react-router-dom";
import { useBookmarks } from "../context/BookmarkContext";
import { CiBookmark, CiBookmarkCheck } from "react-icons/ci";

function StoryCard({
  id,
  title,
  excerpt,
  image,
  category,
  className,
  compact = false,
}) {
  const navigate = useNavigate();
  const { bookmarks, addBookmark, removeBookmark } = useBookmarks();
  const isBookmarked = bookmarks.includes(id);
  const handleBookmark = (e) => {
    e.stopPropagation();
    if (isBookmarked) {
      removeBookmark(id);
    } else {
      addBookmark(id);
    }
  };
  console.log("StoryCard bookmarks:", bookmarks);
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transform transition duration-300 hover:cursor-pointer ${className}`}
      onClick={() => navigate(`/articles/${id}`)}
    >
      <img
        src={image}
        alt={title}
        className={`w-full h-48 object-cover ${className}`}
      />
      <div className="p-4">
        <p className={`${compact ? "text-xs" : "text-sm"} text-gray-500`}>
          {category}
        </p>
        <h3
          className={`${compact ? "text-base sm:text-xl" : "text-xl"} font-bold mt-2 line-clamp-1`}
        >
          {title}
        </h3>
        <p
          className={`${compact ? "text-xs sm:text-sm" : "text-base"} text-gray-600 mt-2 line-clamp-2`}
        >
          {excerpt}
        </p>
        <button
          onClick={handleBookmark}
          aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
          title={isBookmarked ? "Remove bookmark" : "Add bookmark"}
          className={`mt-3 flex items-center justify-center rounded-full p-2 text-2xl transition-colors duration-300 ${
            isBookmarked
              ? "bg-red-100 text-red-600 hover:bg-red-200"
              : "bg-heritage-primary/10 text-heritage-primary hover:bg-heritage-primary hover:text-white"
          }`}
        >
          {isBookmarked ? <CiBookmarkCheck /> : <CiBookmark />}
        </button>
      </div>
    </div>
  );
}

export default StoryCard;
