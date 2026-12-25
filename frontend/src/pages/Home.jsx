import React from 'react'
import {Link} from 'react-router-dom'
const Home = () => {
  return (
    <div>
      <h1>this is homepage</h1>
      <Link to="/add-job">Add Job</Link>
    </div>
  )
}

export default Home
