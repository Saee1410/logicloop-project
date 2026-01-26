import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react'; // { } काढून टाकले
import { problems } from '../data/problemData.js';
import './ProblemStyle.css';

const ProblemPage = () => {
    const { problemId } = useParams();
    const [problem, setProblem] = useState(null);
    const [code, setCode] = useState("");

    useEffect(() => {
        const foundProblem = problems.find(p => p.id === problemId);
        if (foundProblem) {
            setProblem(foundProblem);
            setCode(foundProblem.starterCode);
        }
    }, [problemId]);

    if (!problem) {
        return <div className='loading-text'>Loading Problem...</div>;
    }

    return (
        <div className='solve-layout'>
            <div className='problem-section'>
                <div className='problem-header'>
                    {/* problems ऐवजी problem वापरले */}
                    <span className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}>
                        {problem.difficulty}
                    </span>
                    <h2 className='problem-title'>{problem.title}</h2>
                </div>
                <div className='problem-body'>
                    <p className='description-text'>{problem.description}</p>
                </div>
                <div className='example-section'>
                    <h4>Example</h4>
                    <pre className='code-example'>{problem.example}</pre>
                </div>
                <div className='problem-footer'>
                    <button className='ai-btn'>✨ Get Hint</button>
                </div>
            </div>

            <div className='editor-section'>
                <div className='editor-nav'>
                    <span className='lang-label'>Java</span>
                    <div className='editor-action'>
                        <button className='run-btn'>Run code</button>
                        <button className='submit-btn'>Submit solution</button>
                    </div>
                </div>

                <div className='monaco-wrapper' style={{ height: "100%", minHeight: "500px" }}>
                    <Editor
                        height="100%"
                        theme="vs-dark"
                        defaultLanguage="java"
                        value={code}
                        onChange={(value) => setCode(value)}
                        options={{
                            fontSize: 16,
                            minimap: { enabled: false },
                            automaticLayout: true,
                            scrollBeyondLastLine: false,
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProblemPage;














// import React,{ useState, useEffect } from 'react'
// import { useParams } from 'react-router-dom';
// import Editor from '@monaco-editor/react';
// import { problems } from '../data/problemData.js';
// import './ProblemStyle.css';

// const ProblemPage = () => {
//     const { problemId } = useParams();
//     const [problem, setProblem] = useState(null);
//     const [code, setCode] = useState("");

//     useEffect( () => {
//         const foundProblem = problem.find (p => p.id === problemId);
//         if( foundProblem) {
//             setProblem(foundProblem);
//             setCode(foundProblem.starterCode);
//         }
//     }, [problemId]);

//     if (!problem) {
//         return <div className='loading-text'>Loading Problem...</div>
//     }
//   return (
//     <div>
//         <div className='solve-layout'>
//             <div className='problem-section'>
//                 <div className='problem-header'>
//                     <span className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}>
//                         {problem.difficulty}
//                     </span>
//                     <h2 className='problem-title'>{problem.title}</h2>
//                 </div>
//                 <div className='problem-body'>
//                     <p className='description-text'>{problem.description}</p>
//                 </div>
//                 <div className='example-section'>
//                     <h4>Example</h4>
//                     <pre className='code-example'>{problem.example}</pre>
//                 </div>
//             </div>

//             <div className='problem-footer'>
//                 <button className='ai-btn'></button>
//             </div>
//         </div>

//         <div className='editor-section'>
//             <div className='editor-nav'>
//                 <span className='lang-label'>Java</span>
//                 <div className='editor-action'>
//                     <button className='run-btn'>Run code</button>
//                     <button className='submit-btn'>Submit solution</button>
//                 </div>
//             </div>

//             <div className='monaco-wrapper'>
//                 <Editor
//                 height="100%"
//                 them="vs-dark"
//                 defaultLanguage="java"
//                 value={code}
//                 onChange={(value) => setCode(value)}
//                 options={{
//                     fontSize: 16,
//                     minimap: { enabled: false},
//                     automaticLayout: true,  
//                     SrcrollBeyondLastLine: false,
//                 }}
//                 />
//             </div>
//         </div>

//     </div>
//   )
// }

// export default ProblemPage;