import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './ProblemStyle.css';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/problems")
      .then(res => res.json())
      .then(data => {
        setProblems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading problems...</h2>;

  return (
    <div className="problem-list">
      <h1>Problems</h1>

      {problems.map(problem => (
        <div key={problem._id} className="problem-card">
          <h3>{problem.title}</h3>
          <p>{problem.description}</p>
          <span>{problem.difficulty}</span>

          <Link to={`/problems/${problem._id}`}>
            Solve →
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ProblemList;



