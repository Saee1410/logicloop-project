import React from 'react'
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const navigate = useNavigate();
  return (
    <div className='auth-container'>
        <div className='auth-card signup-card'>
            <h2 className='auth-title'>Join LogicLoop</h2>
            <p className='auth-subtitle'>Start your coding journey with LogicLoop...</p>

            <form className='auth-form'>
                <div className='input-group'>
                    <label>Name</label>
                    <input type="text" placeholder='Enter your name' required />
                </div>

                 <div className='input-group'>
                    <label>Email</label>
                    <input type="email" placeholder='Enter your email' required />
                </div>

                 <div className='input-group'>
                    <label>Password</label>
                    <input type="password" placeholder='Enter your password' required />

                    <button type="submit" className='auth-btn'>Create Account</button>
                </div>
               
            </form>
            <p className='auth-footer'>Already have an account?{navigate('./login')} <a href="/login">Login here</a></p>
        </div>

    </div>
  );
};

export default Signup;