import React, { useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrentState] = useState("Login");

  return (
    <div className='login-popup'>
      <form className="login-popup-container">
        
        {/* Header */}
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img 
            src={assets.cross_icon} 
            alt="Close" 
            onClick={() => setShowLogin(false)} 
            className="close-icon"
          />
        </div>

        {/* Inputs */}
        <div className="login-popup-inputs">
          {currState === "Sign Up" && (
            <input 
              type="text" 
              placeholder="Your Name" 
              required 
            />
          )}
          <input 
            type="email" 
            placeholder="Your Email" 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            required 
          />
        </div>

        {/* Button */}
        <button type="submit">
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Terms and Switch */}
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the Terms of Use & Privacy Policy</p>
        </div>

        {/* Switch between login/signup */}
        <div className="login-popup-switch">
          {currState === "Login" ? (
            <p>
              Create a new account?{" "}
              <span onClick={() => setCurrentState("Sign Up")}>Click here</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setCurrentState("Login")}>Login here</span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default LoginPopup;
