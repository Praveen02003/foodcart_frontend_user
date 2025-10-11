import React, { useContext, useEffect } from 'react'
import '../Login/Login.css'
import { Mycontext } from '../App'
import { loginuser } from '../Functions/Loginuser'
import { useNavigate } from 'react-router-dom'
import { restrictuserlogin } from '../Functions/Restrictuser'
import { Snackbar, Alert, Button } from "@mui/material";
export const Login = () => {
  const {
    loginmail,
    setLoginmail,
    loginpassword,
    setLoginpassword,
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
  }, [])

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

          <button onClick={() => loginuser(loginmail, loginpassword, navigate, setOpen, setSeverity, setMessage)}>
            Login
          </button>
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
