import React from 'react'
import { useNavigate } from 'react-router-dom';

function StoryCard({ id, title, excerpt, image, category, className, compact = false }) {
  const navigate = useNavigate();
  return (
    <div  className={`bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transform transition duration-300 hover:cursor-pointer ${className}`} onClick={() => navigate(`/articles/${id}`)}>
      <img src={image} alt={title} className={`w-full h-48 object-cover ${className}`} />
      <div className="p-4">
        <p className={`${compact ? "text-xs" : "text-sm"} text-gray-500`}>{category}</p>
        <h3 className={`${compact ? "text-base sm:text-xl" : "text-xl"} font-bold mt-2`}>{title}</h3>
        <p className={`${compact ? "text-xs sm:text-sm" : "text-base"} text-gray-600 mt-2 line-clamp-2`}>{excerpt}</p>
      </div>
    </div>
  );
}

export default StoryCard
