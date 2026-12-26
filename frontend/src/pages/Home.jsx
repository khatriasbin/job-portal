import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const Home = () => {
  const [jobs, setJobs] = useState([]);
  useEffect(()=>{
    const fetchJobs=async ()=>{
      try {
        const response=await fetch("http://localhost:3000/api/jobs")
        const data=await response.json()
        setJobs(data)
      }catch(error){
        console.log("failed to fetch jobs")
      }
    }
    fetchJobs();
  },[])
  return (
    <div>
      <h1>job prortal</h1>
      <Link to="/add-job">Add Job</Link>
      {jobs.length === 0 ? (
        <h2>No jobs found</h2>
      ) : (
        jobs.map((job, index) => (
          <div key={index}>
            <h1>{job.jobTitle}</h1>
            <h1>{job.companyName}</h1>
            <h1>{job.salary}</h1>
            <h1>{job.jobType}</h1>
            <h1>{job.requirement}</h1>
            <h1>{job.description}</h1>
            <Link to={`jobs/${index}`}>View Details</Link>
          </div>
        ))
      )}
    </div>
  );
};

export default Home;
