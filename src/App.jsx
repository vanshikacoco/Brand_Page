import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { BrowserRouter,Routes,Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import About from './components/About'
import Contact from './components/Contact'
import Setting from './components/Setting'
import Home from './components/Home'
import PageNotFound from './components/PageNotFound'


function App() {
  

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/setting' element={<Setting/>}/>
      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    </BrowserRouter>
    

  )
}

export default App
