import React from "react";
import { Link } from "react-router-dom";
const Home = ({ jobs }) => {
  return (
    <div>
      <h1>this is homepage</h1>
      <Link to="/add-job">Add Job</Link>
      {jobs.length === 0 ? (
        <h2>No jobs found</h2>
      ) : (
        jobs.map((job,index) => (
          // jobTitle,,location,salary,jobType,requirement,description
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
