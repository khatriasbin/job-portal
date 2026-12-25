import React, { useState } from 'react'

const AddJob = () => {
    const[jobTitle,setJobTitle]=useState("")
    const [salary,setSalary]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault()
        alert("add job successfully")
    }
    return (
    <div>
      <h1>Add Job details here</h1>
      <form onSubmit={handleSubmit} method="POST">
        <input type="text" placeholder='Enter job title' value={jobTitle} onChange={(e)=>setJobTitle(e.target.value)}/>
        <input type="text" placeholder="Enter salary" value={salary} onChange={(e)=>setSalary(e.target.value)} />
        <button type="submit">Add Job</button>
      </form>
    </div>
  )
}

export default AddJob
