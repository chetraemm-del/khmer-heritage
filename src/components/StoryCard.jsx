import React from "react";
import { useNavigate } from "react-router-dom";
import { useBookmarks } from "../context/BookmarkContext";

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
          className={`${compact ? "text-base sm:text-xl" : "text-xl"} font-bold mt-2`}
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
          className={`mt-3 w-auto px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-base rounded-md ${isBookmarked ? "bg-red-600 text-white" : "bg-heritage-primary text-white"}`}
        >
          {isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
        </button>
      </div>
    </div>
  );
}

export default StoryCard;
