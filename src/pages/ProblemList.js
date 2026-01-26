import React from 'react';
import { Link } from 'react-router-dom';
import { problems } from '../data/problemData.js'; 
import './ProblemStyle.css';

const ProblemList = () => {
  return (
    <div className="list-container">
      <h1 className="list-title">DSA Problem Set</h1>
      <div className="table-wrapper">
        <div className="table-header">
          <span>Title</span>
          <span>Difficulty</span>
          <span>Action</span>
        </div>
        {problems && problems.map((problem) => (
          <div key={problem.id} className="table-row">
            <span className="p-title">{problem.title}</span>
            <span className={`p-diff ${problem.difficulty ? problem.difficulty.toLowerCase() : ''}`}>
              {problem.difficulty}
            </span>
            <Link to={`/solve/${problem.id}`}>
              <button className="solve-btn">Solve</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProblemList;





// import React from 'react';
// import { Link } from 'react-router-dom';

// import { problems } from '../data/problemData.js'; 
// import './ProblemStyle.css';

// const ProblemList = () => {
//   return (
//     <div className="list-container">
//       <h1 className="list-title">DSA Problem Set</h1>
      
//       <div className="table-wrapper">
//         {/* Header Section */}
//         <div className="table-header">
//           <span>Title</span>
//           <span>Difficulty</span>
//           <span>Action</span>
//         </div>

//         {/* Problems Mapping Section */}
//         {problems && problems.map((problem) => (
//           <div key={problem.id} className="table-row">
//             <span className="p-title">{problem.title}</span>
//             <span className={`p-diff ${problem.difficulty ? problem.difficulty.toLowerCase() : ''}`}>
//               {problem.difficulty}
//             </span>
//             <Link to={`/solve/${problem.id}`}>
//               <button className="solve-btn">Solve</button>
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProblemList;