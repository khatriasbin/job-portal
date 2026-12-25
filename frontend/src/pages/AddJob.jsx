import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const AddJob = ({jobs,setJobs}) => {
    const navigate=useNavigate()
    const[jobTitle,setJobTitle]=useState("")
    const [salary,setSalary]=useState("")
    const [companyName,setCompanyName]=useState("")
    const [location,setLocation]=useState("")
    const[jobType,setJobType]=useState("")
    const[requirement,setRequirement]=useState("")
    const[description,setDescription]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault()
        const job={jobTitle,companyName,location,salary,jobType,requirement,description}
        setJobs([...jobs,job])
        console.log(job)
        navigate("/")
    }
    return (
    <div>
      <h1>Add Job details here</h1>
      <form onSubmit={handleSubmit} method="POST">
        <input type="text" placeholder='Enter job title' value={jobTitle} onChange={(e)=>setJobTitle(e.target.value)}/>
        <input type="text" value={companyName} placeholder='Enter company name' onChange={(e)=>setCompanyName(e.target.value)} />
        <input type="text" value={location} placeholder='Enter company location' onChange={(e)=>setLocation(e.target.value)} />
        <select value={jobType} onChange={(e)=>setJobType(e.target.value)}>
            <option value="fullTime">Full Time</option>
            <option value="partTime">Part Time</option>
            <option value="internship">Internship</option>
            <option value="remote">Remote</option>
        </select>
        <input type="text" placeholder='Enter job description ' value={description} onChange={(e)=>setDescription(e.target.value)}/>
        <input type="text" placeholder='Enter requirements' value={requirement}  onChange={(e)=>setRequirement(e.target.value)}/>
        <input type="number" placeholder="Enter salary" value={salary} onChange={(e)=>setSalary(e.target.value)} />
        <button type="submit">Add Job</button>
      </form>
    </div>
  )
}

export default AddJob
