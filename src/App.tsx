import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { StyleProvider } from './contexts/StyleContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import SwissHome from './pages/Home/SwissHome'
import InvestZone from './pages/InvestZone'
import InvestFlow from './pages/InvestFlow'
import ProfitCalc from './pages/ProfitCalc'
import Scenario from './pages/Scenario'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <StyleProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/swiss" element={<SwissHome />} />
            <Route path="/invest-zone" element={<InvestZone />} />
            <Route path="/invest-flow" element={<InvestFlow />} />
            <Route path="/profit-calc" element={<ProfitCalc />} />
            <Route path="/scenario" element={<Scenario />} />
          </Routes>
        </Layout>
      </StyleProvider>
    </ThemeProvider>
  )
}

export default App
