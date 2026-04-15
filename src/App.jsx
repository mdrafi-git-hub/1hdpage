import React from 'react'

import TrustStrip from './Components/Truststrip'
import { HeroSection } from './Components/HeroSection'
import ProblemSolution from './Components/ProblemSolution'
import HowItWorks from './Components/HowItWorks'
import Services from './Components/Services'
import WhyChooseUs from './Components/WhyChooseUs'
import LeadForm from './Components/LeadForm'
import FAQSection from './Components/FAQSection'
import LimitedAvailability from './Components/LimitedAvailability'
import ReadyToStart from './Components/ReadyToStart'
import Navbar from './Components/Navbar'

const App = () => {
  return (
   <div>
    <Navbar />
    <HeroSection />
    <ProblemSolution />
    {/* <TrustStrip /> */}
    <HowItWorks />
    <Services />
    <WhyChooseUs />
    <LeadForm />
    <FAQSection />
    <LimitedAvailability />
    <ReadyToStart />
    
   </div>
  )
}

export default App
