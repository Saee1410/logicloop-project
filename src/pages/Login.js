import React from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
  return (
    <div className='auth-container'>
        <div className='auth-card'>
            <h2 className='auth-title'>Welcome Back</h2>
            <p className='auth-subtitle'>Login to your LogicLoop account</p>

            <form className='auth-form'>
                <div className='input-group'>
                    <label>Email</label>
                    <input type="email" placeholder='Enter you email' required />
                </div>

                <div className='input-group'>
                    <label>Password</label>
                    <input type="password" placeholder='Enter your password' required />
                </div>

                <button type="submit" className="auth-btn">Login</button>
            </form>
            
            <p className='auth-footer'>Don't have an account? {navigate('/Signup') }<a href="/signup">Signup now</a>
            </p>
        </div>

    </div>
  );
};

export default Login;