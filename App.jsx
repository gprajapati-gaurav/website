import React from 'react'
import HeroSection from './HeroSection'
import BenefitsSection from './BenefitSection'
import CuratedCollection from './CuratedCollection'
import Soneva from './Soneva'
import Cheval from './Cheval'
import Canavas from './Canavas'
import Chedi from './Chedi'
import Tokyo from './Tokyo'
import Journal from './Journal'
import Footer from './Footer'




const App = () => {
  return (
    <div>
     <HeroSection/> <br /><br /><br />
     <BenefitsSection/>
     <CuratedCollection/>
     <Soneva/>
     <Cheval/>
     <Canavas/>
     <Chedi/>
     <Tokyo/>
     <Journal/>
     <Footer/>
    </div>
  )
}

export default App