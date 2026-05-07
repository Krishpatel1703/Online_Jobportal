import { useEffect, useState } from "react";

function App() {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("Loading jobs...");

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then(res => res.json())
      .then(data => {
        setJobs(data.jobs || []);
        setStatus("");
      })
      .catch(() => setStatus("Unable to load jobs. Make sure the backend is running on port 5000."));
  }, []);

  return (
    <div>
      <h1>Jobs</h1>
      {status && <p>{status}</p>}
      <ul>
        {jobs.map(job => (
          <li key={job._id}>{job.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
