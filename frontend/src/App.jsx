import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<h1>job portal home</h1>}/>
        <Route path="/login" element={<h1>login page</h1>}/>
        <Route path="/register" element={<h1>register page</h1>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
