import React from 'react'

function StoryCard({ title, excerpt, image , category }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transform transition duration-300 hover:cursor-pointer">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <p className="text-sm text-gray-500">{category}</p>
        <h3 className="text-xl font-bold mt-2">{title}</h3>
        <p className="text-gray-600 mt-2">{excerpt}</p>
      </div>
    </div>
  );
}

export default StoryCard
