import React, { useState } from "react";
import { useParams } from "react-router-dom";
const JobDetails = ({ jobs }) => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/jobs/${id}`);
        const data = await response.json();
        setJob(data);
      } catch (error) {
        console.log(error);
      }
    };
  }, []);

  return (
    <div>
      <h1>Job details</h1>
      {!job ? (
        <h1>job not found</h1>
      ) : (
        <div>
          <h1>{job.jobTitle}</h1>
          <h1>{job.companyName}</h1>
          <h1>{job.location}</h1>
          <h1>{job.salary}</h1>
          <h1>{job.jobType}</h1>
          <h1>{job.requirement}</h1>
          <h1>{job.description}</h1>
          <button>Apply</button>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
