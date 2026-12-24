import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import BrandStoryBanner from '../components/BrandStoryBanner'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'

const Home = () => {
  return (
    <div>
        <Hero/>
        <BestSeller/>
        <BrandStoryBanner/>
        <LatestCollection/>
        <OurPolicy/> 
        <NewsletterBox/>   
      
    </div>
  )
}

export default Home
