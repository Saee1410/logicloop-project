import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import './App.css';
import Login from './pages/Login';  
import Signup from './pages/Signup';  
import ProblemList from './pages/ProblemList';
import ProblemPage from './pages/ProblemPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

 
function App() {
  return (
    <Router>
      <Navbar />
      <div className="app">
       
        <Routes>
       
          <Route path="/" element={<Home />} />
          
         
          <Route path="/login" element={<Login />} />
          
         
          <Route path="/signup" element={<Signup />} />

          <Route path="/problems" element={<ProblemList />} /> 

          <Route path="/solve/:problemId" element={<ProblemPage />} />

         

          
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App;
