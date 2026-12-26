import Hero from '../components/home/Hero.jsx'
import WelcomeSection from '../components/home/WelcomeSection.jsx'
import FeaturedDestinations from '../components/home/FeaturedDestinations.jsx'
import PopularTrips from '../components/home/PopularTrips.jsx'
import WhyChoose from '../components/home/WhyChoose.jsx'
import DiscoverEgypt from '../components/home/DiscoverEgypt.jsx'
import TravelMoments from '../components/home/TravelMoments.jsx'
import FinalCTA from '../components/home/FinalCTA.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WelcomeSection />
      <FeaturedDestinations />
      <PopularTrips />
      <WhyChoose />
      <DiscoverEgypt />
      <TravelMoments />
      <FinalCTA />
      <div id="main-content" />
    </>
  )
}
