import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/home/Hero'
import FeaturedStories from './components/home/FeaturedStories'

function App() {
  return (
    <>
     <Navbar />
     <Hero/>
     <FeaturedStories/>
    </>
  )
}

export default App
