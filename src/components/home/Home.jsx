import React from 'react'
import Hero from './Hero'
import FeaturedStories from './FeaturedStories'
import LatestArticles from './LatestArticles'

function Home() {
  return (
    <div>
      <Hero />
      <FeaturedStories />
      <LatestArticles />
    </div>
  )
}

export default Home
