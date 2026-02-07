import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './ProblemStyle.css';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch data from backend API
    fetch("http://localhost:5000/api/problems")
      .then((res) => res.json())
      .then((data) => {
        setProblems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching problems:", err);
        setLoading(false);
      });
  }, []);

  const handleSolveClick = (problemId) => {
    const token = localStorage.getItem("token");
    if(token) {
      navigate(`/problem/${problemId}`);
    } else {
      alert("Please login first to solve problems! 😊");
      navigate("/login");
    }
  }

  if (loading) return <div className="loader">Loading...</div>;

  return (
    <div className="problem-list-container">
      <h1 className="main-heading">Explore Problems</h1>
      <div className="table-container">
        <table className="problem-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Difficulty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem) => (
              <tr key={problem._id}>
                <td className="problem-title">{problem.title}</td>
                <td>
                  <span className={`diff-badge ${problem.difficulty.toLowerCase()}`}>
                    {problem.difficulty}
                  </span>
                </td>
                <td>
                  <button className="solve-link" onClick={() => handleSolveClick(problem._id)}>
                    Solve →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProblemList;
