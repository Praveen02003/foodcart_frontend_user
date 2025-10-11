import React, { useContext, useEffect } from 'react'
import '../Signup/Signup.css'
import { Mycontext } from '../App'
import { signupuser } from '../Functions/Signupuser'
import { useNavigate } from 'react-router-dom'
import { restrictuserlogin } from '../Functions/Restrictuser'
import { Snackbar, Alert, Button } from "@mui/material";
export const Signup = () => {
  const {
    signupname,
    setSignupname,
    signupmail,
    setSignupmail,
    signuppassword,
    setSignuppassword,
    signupconfirmpassword,
    setSignupconfirmpassword,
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
    <div className="signup-page">
      <div className="signup-card">
        <h1>Create Account</h1>
        <p className="subtitle">Join us and start your journey today!</p>

        <div className="signup-form">
          <label>
            Full Name
            <input
              type="text"
              placeholder="Enter your name"
              onChange={(e) => setSignupname(e.target.value)}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(e) => setSignupmail(e.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              onChange={(e) => setSignuppassword(e.target.value)}
            />
          </label>

          <label>
            Confirm Password
            <input
              type="password"
              placeholder="Confirm your password"
              onChange={(e) => setSignupconfirmpassword(e.target.value)}
            />
          </label>

          <button
            onClick={() =>
              signupuser(
                signupname,
                signupmail,
                signuppassword,
                signupconfirmpassword,
                setOpen,
                setMessage,
                setSeverity
              )
            }
          >
            Sign Up
          </button>
        </div>

        <p className="login-text">
          Already have an account?
          <span
            className="login-span"
            onClick={() => navigate("/login")}
          >
            Login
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
