import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Apropos from './components/Apropos'
import Catalogue from './components/Catalogue'

const App = () => {
  return (
    <div>
      <Navbar/>

      <main>
        
        <div id="home">
          <Home/>
        </div>

        <div id="a-propos">
          <Apropos/>
        </div>

        <div id="catalogue">
          <Catalogue/>
        </div>

      </main>
    </div>
  )
}

export default App
