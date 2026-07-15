import React from 'react'
import Topbar from './components/Topbar'
import Banner from './components/Banner'
import Hero from './components/Hero'
import BusinessSection from './components/BusinessSection'
import PlatformServices from './components/PlatformServices'
import ConnectedPlatform from './components/ConnectedPlatform'
import CTASection from './components/CTASection'

const App = () => {
  return (
    <div>
      <Topbar />
      <Banner />
      <Hero />
      <BusinessSection />
      <PlatformServices />
      <ConnectedPlatform />
      <CTASection />
    </div>
  )
}

export default App