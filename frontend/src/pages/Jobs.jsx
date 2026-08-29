import { useEffect, useState } from "react";
import axios from "axios";
import "./Jobs.css";
import { useNavigate } from "react-router-dom";

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
const navigate = useNavigate();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/jobs"
                );

                if (response.data.success) {
                    setJobs(response.data.jobs);
                } else {
                    setError("Unable to fetch jobs");
                }
            } catch (err) {
                console.error(err);
                setError("Unable to connect to the server");
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    if (loading) {
        return (
            <div className="jobs-page">
                <h1>Available Jobs</h1>
                <p>Loading jobs...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="jobs-page">
                <h1>Available Jobs</h1>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <main className="jobs-page">

            <section className="jobs-header">
                <span>OPPORTUNITIES</span>

                <h1>
                    Find Your Perfect Job
                </h1>

                <p>
                    Explore jobs and internships matched with your
                    career goals.
                </p>
            </section>

            <section className="jobs-grid">

                {jobs.map((job) => (
                    <div className="job-card" key={job.job_id}>

                        <div className="job-card-top">
                            <span className="employment-type">
                                {job.employment_type}
                            </span>
                        </div>

                        <h2>{job.title}</h2>

                        <h3>{job.company_name}</h3>

                        <p className="job-description">
                            {job.description}
                        </p>

                        <div className="job-info">
                            <p>
                                📍 {job.location}
                            </p>

                            <p>
                                🎓 Minimum CGPA: {job.minimum_cgpa}
                            </p>

                            <p>
                                📚 Maximum Backlogs: {job.maximum_backlogs}
                            </p>

                            <p>
                                💰 Salary: ₹{job.salary}
                            </p>

                            <p>
                                📅 Deadline:{" "}
                                {new Date(
                                    job.application_deadline
                                ).toLocaleDateString()}
                            </p>
                        </div>
<button
    className="apply-btn"
    onClick={() => navigate(`/jobs/${job.job_id}`)}
>
    View Details →
</button>
                    </div>
                ))}

            </section>

        </main>
    );
}

export default Jobs;