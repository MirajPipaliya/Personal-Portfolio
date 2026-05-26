import React from 'react'

import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './pages/Home'
import ScrollProgress from './Components/ScrollProgress'

const App = () => {
  return (

    <div className="bg-zinc-950 text-white min-h-screen">
      
      <ScrollProgress />
      <Navbar />

      <Home />

      <Footer />

    </div>

  )
}

export default App