import './App.css'
import { useState } from 'react'
import Header from './components/Header/Header'
import LandingSection from './components/LandingSection/LandingSection'
import Services from './components/Services/Services'
import About from './components/About/About'
import Footer from './components/Footer/Footer'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode)

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <Header  toggle={toggleDarkMode}/>
      <LandingSection />
      <Services />
      <About />
      <Footer />
    </div>
  )
}

export default App
