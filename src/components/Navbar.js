import React from 'react';
import { Link } from 'react-router-dom';
import './NavbarFooter.css';
import logoImg from '../assets/logo.png';

const Navbar = () => {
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
                    <li><Link to="/leaderboard">Leaderboard</Link></li>
                </ul>

                <div className="nav-auth">
                    <Link to="/login" className="login-btn">Login</Link>
                    <Link to="/signup" className="signup-btn">Get Started</Link>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
