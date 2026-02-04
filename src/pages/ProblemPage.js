import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import './ProblemStyle.css';
const ProblemPage = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/problems/${id}`)
      .then(res => res.json())
      .then(data => setProblem(data));
  }, [id]);

  if (!problem) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>{problem.title}</h1>
      <p>{problem.description}</p>
      <strong>Difficulty: {problem.difficulty}</strong>
    </div>
  );
};

export default ProblemPage;
