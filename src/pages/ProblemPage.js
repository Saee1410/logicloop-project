import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import './ProblemStyle.css';
import startSound from '../assets/game-start.mp3';

const ProblemPage = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [userCode, setUserCode] = useState("");
  const [language, setLanguage] = useState("java"); 
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  // Audio object
    const audio = new Audio(startSound);
  
    const playSound = () => {
      audio.currentTime = 0;
      audio.play().catch(error => {
        console.log(
          "Sound play!",
          error
        );
      });
    };

  const languageIds = {
    java: 62,
    python: 71,
    cpp: 54
  };

  useEffect(() => {
    axios.get(`http://localhost:5000/api/problems/${id}`)
      .then(res => {
        console.log("Database Response:", res.data); 
        setProblem(res.data);
        setUserCode(res.data.starterCode?.java || "// Write your code here...\npublic class Main {\n    public static void main(String[] args) {\n        \n    }\n}");
      })
      .catch(err => console.log("API Error:", err));
  }, [id]);

  const handleRun = async () => {
  playSound();
  setIsRunning(true);
  setOutput("Running...");
  try {
    const response = await axios.post('http://localhost:5000/api/compiler/run', {
      code: userCode,
      language_id: language
    });

    
    const result = response.data;

    if (result.stderr) {
      setOutput("❌ Error:\n" + result.stderr);
    } else if (result.output !== undefined) {
      setOutput(result.output || "✅ Success (No Output)");
    } else {
      setOutput("❌ Error: Unexpected response format");
    }
  } catch (err) {
    setOutput(" Connection Error: " + (err.response?.data?.error || err.message));
  } finally {
    setIsRunning(false);
  }
};
  

  if (!problem) return <div className="loading">Loading Problem Details...</div>;

  return (
    <div className="problem-container">
      
      <div className="problem-info">
        <h2 className="title-text">{problem.title}</h2>
        <span className={`badge ${problem.difficulty?.toLowerCase()}`}>
          {problem.difficulty}
        </span>
        
        <div className="content-section">
          <h4>Statement:</h4>
          <p className="description-text">{problem.statement}</p>
        </div>

        <div className="example-box">
          <h4>Input/Output Format:</h4>
          <p><strong>Input:</strong> {problem.inputFormat}</p>
          <p><strong>Output:</strong> {problem.outputFormat}</p>
        </div>

        {/* Examples loop */}
        {problem.examples && problem.examples.length > 0 && (
          <div className="content-section">
            <h4>Examples:</h4>
            {problem.examples.map((ex, index) => (
              <div key={index} className="example-item">
                <pre>
                  <strong>Input:</strong> {ex.input || "N/A"}<br/>
                  <strong>Output:</strong> {ex.output || "N/A"}<br/>
                  {ex.explanation && <><strong>Explanation:</strong> {ex.explanation}</>}
                </pre>
              </div>
            ))}
          </div>
        )}

           
        

        {/* Constraints */}
        {problem.constraints && problem.constraints.length > 0 &&  (
          <div className="content-section">
            <h4>Constraints:</h4>
            <ul className="constraints-list">
              {problem.constraints.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}
      </div>

      {/* left: Code Editor */}
      <div className="editor-side">
        <div className="editor-header">
          <select 
          value={language}
          onChange={(e) => {
            const lang = e.target.value;
            setLanguage(lang);
            setUserCode(problem.starterCode[lang]);
          }}
           className='lang-select'
           >
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="python">Python</option>
           </select>


          <button className="run-btn"
          onClick={handleRun}
          disabled={isRunning}
          >
            {isRunning ? "Running..." : "Run Code"}
          </button>
        </div>
        <div className="editor-wrapper">
          <Editor
            height="80vh"
            theme="vs-dark"
            defaultLanguage={language}
            value={userCode}
            onChange={(value) => setUserCode(value)}
            options={{ fontSize: 14, minimap: { enabled: false }, scrollBeyondLastLine: false }}
          />
        </div>


        <div className="output-section-bottom">
             <h4 style={{ color: '#fff', marginBottom: '5px' }}>Console Output:</h4>
             <div className="output-display-box">
             <pre>{output || "Your output will appear here..."}</pre>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemPage;