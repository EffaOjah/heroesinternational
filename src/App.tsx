import TopNav from './components/TopNav'
import Hero from './components/Hero'
import Mission from './components/Mission'
import Differentiators from './components/Differentiators'
import EventsNews from './components/EventsNews'
import SocialFeed from './components/SocialFeed'
import Programs from './components/Programs'
import WhyChooseUs from './components/WhyChooseUs'
import Location from './components/Location'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-white text-on-surface font-body min-h-screen">
      <TopNav />
      <main>
        <Hero />
        <Mission />
        <Differentiators />
        <EventsNews />
        <SocialFeed />
        <Programs />
        <WhyChooseUs />
        <Location />
      </main>
      <Footer />
    </div>
  )
}

export default App
