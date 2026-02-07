import React from 'react';
import { Link, useNavigate} from 'react-router-dom';
import './NavbarFooter.css';
import logoImg from '../assets/logo.png';

const Navbar = () => {

     const navigate = useNavigate();
     const token = localStorage.getItem("token");
       
     const handleLogout = () => {
        localStorage.removeItem("token");
        alert("Logged out successfully! ");
        navigate("/login");
     }


    return (
        <nav className="navbar">
            <div className="nav-container">

                <img src={logoImg} className="nav-logo-img" alt="logo" />

                <Link to="/" className="nav-logo">
                    Logic<span>Loop</span>
                </Link>

                <ul className="nav-menu">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/problems">Problems</Link></li>
                </ul>

                <div className="nav-auth">
                    <Link to="/login" className="login-btn">Login</Link>
                    <Link to="/signup" className="signup-btn">Get Started</Link>

                    <div className="nav-buttons">
            {token ? (
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            ) : (
              <button onClick={() => navigate('/login')} className="login-btn">Login</button>
            )}
          </div>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
