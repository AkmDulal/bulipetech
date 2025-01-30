import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LayoutComponent from "./Layout/LayoutComponent"
import Banner from "./Componends/Banner"
import BannerBottom from "./Componends/BannerBottom"
import WhatWeDo from "./Componends/WhatWeDo"
import HowdoesitWork from "./Componends/HowdoesitWork"
import OurPrograms from "./Componends/OurPrograms"
import OurCommunity from "./Componends/OurCommunity"
import OurPartners from "./Componends/OurPartners"
import Testimonials from "./Componends/Testimonials"
import LatestNews from "./Componends/LatestNews"

function App() {
  return (
    <>
      <div>
        <LayoutComponent>
          <Banner />
          <BannerBottom />
          <WhatWeDo />
          <HowdoesitWork />
          <OurPrograms />
          <OurCommunity />
          <OurPartners />
          <Testimonials />
          <LatestNews />
        </LayoutComponent>
      </div>
    </>
  )
}

export default App
