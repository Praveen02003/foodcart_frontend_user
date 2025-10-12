import React, { useContext, useEffect } from 'react'
import '../Login/Login.css'
import { Mycontext } from '../App'
import { loginuser } from '../Functions/Loginuser'
import { useNavigate } from 'react-router-dom'
import { restrictuserlogin } from '../Functions/Restrictuser'
import { Snackbar, Alert, Button } from "@mui/material";
import { rememberme } from '../Functions/Remeberme'
export const Login = () => {
  const {
    loginmail,
    setLoginmail,
    loginpassword,
    setLoginpassword,
    count,
    setCount,
    open,
    setOpen,
    severity,
    setSeverity,
    message,
    setMessage
  } = useContext(Mycontext)

  const navigate = useNavigate()

  useEffect(() => {
    restrictuserlogin(navigate)
  }, [count])

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p className="subtitle">Login to continue your journey</p>

        <div className="login-form">
          <label>
            Email
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(e) => setLoginmail(e.target.value)}
              value={localStorage.getItem("remembermail")}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              onChange={(e) => setLoginpassword(e.target.value)}
            />
          </label>

          <div className="remember-container">
            <input type="checkbox" onChange={() => { rememberme(loginmail, count, setCount) }} checked={localStorage.getItem("remembermail")} />
            <span>Remember me</span>
          </div>
          <button onClick={() => loginuser(loginmail, loginpassword, navigate, setOpen, setSeverity, setMessage)}>
            Login
          </button>
        </div>
        <div className="forgot-password">
          <label>
            <p onClick={()=>{navigate('/forgetpassword')}}>Forgot password?</p>
          </label>
        </div>

        <p className="signup-text">
          Don't have an account?{" "}
          <span className="signup-span" onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </p>
      </div>
      <Snackbar
        open={open}
        autoHideDuration={500}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={severity} onClose={() => setOpen(false)} >
          {message}
        </Alert>
      </Snackbar>
    </div>

  )
}
