import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './Components/NavBar'
import Banner from './Components/Banner'
import ServicesPart from './Components/ServicesPart'

function App() {


  return (
    <>
    <NavBar/>
    <Banner/>
    <ServicesPart/>
    </>
  )
}

export default App
