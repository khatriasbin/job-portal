import React,{useState} from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AddJob from './pages/AddJob'
import JobDetails from './pages/JobDetails'
const App = () => {
  const [jobs,setJobs]=useState([])
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home jobs={jobs}/>}/>
        <Route path="/add-job" element={<AddJob jobs={jobs} setJobs={setJobs}/>}/>
        <Route path="/jobs/:id" element={<JobDetails jobs={jobs}/>}/>
        
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
