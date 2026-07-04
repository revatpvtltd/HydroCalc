import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Hero from './components/Hero'
import EnergyTimeline from './components/EnergyTimeline'
import MasterFormula from './components/MasterFormula'
import VariableCards from './components/VariableCards'
import TurbineGuide from './components/TurbineGuide'
import Calculator from './components/Calculator/Calculator'
import ExampleProjects from './components/ExampleProjects'
import Footer from './components/Footer'
import { DEFAULT_PARAMS, type CalcParams } from './utils/constants'

export default function App() {
  const [params, setParams] = useState<CalcParams>(DEFAULT_PARAMS)

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg">
        <Hero />
        <EnergyTimeline />
        <MasterFormula />
        <VariableCards />
        <TurbineGuide />
        <Calculator params={params} onChange={setParams} />
        <ExampleProjects onLoad={setParams} />
        <Footer />
      </div>
    </BrowserRouter>
  )
}
