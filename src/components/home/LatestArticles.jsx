import React from 'react'
import StoryCard from '../StoryCard'

import latestArticles from '../../data/latestArticles'
import { useNavigate } from 'react-router-dom'

function LatestArticles() {
  const navigate = useNavigate()
  return (
    <div>
      <section className="py-1 px-3 sm:px-6 max-w-7xl mx-auto mb-50">
        <div className="max-w-7xl mx-auto px-0 md:px-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">អត្ថបទថ្មីៗ</h1>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {latestArticles.map((article) => (
          <StoryCard onClick={() => navigate(`/articles/${article.id}`)}
            key={article.id}
            title={article.title}
            excerpt={article.excerpt}
            image={article.image}
            category={article.category}
            className="object-top"
            compact
          />
        ))}
        </div>
      </div>
    </section>
    </div>
  )
}

export default LatestArticles
