import React, { useContext } from 'react'
import '../Forgetpassword/Forgetpassword.css'
import { Mycontext } from '../App'
import { updatepassword } from '../Functions/Updatepassword'
import { Snackbar, Alert, Button } from "@mui/material";
import { useNavigate } from 'react-router-dom';
export const Forgetpassword = () => {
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

  return (
    <div className="forget-password-page">
      <div className="forget-password-card">
        <h1>Forgot Password</h1>

        <div className="forget-password-form">
          <label>
            Email
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(event) => setLoginmail(event.target.value)}
              value={loginmail}
            />
          </label>

          <label>
            New Password
            <input
              type="password"
              placeholder="Enter new password"
              onChange={(event) => setLoginpassword(event.target.value)}
              value={loginpassword}
            />
          </label>

          <button
            onClick={() => {
              updatepassword(navigate, loginmail, loginpassword, setOpen, setSeverity, setMessage);
            }}
          >
            Update Password
          </button>
        </div>
      </div>
      <Snackbar
        open={open}
        autoHideDuration={500}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={severity} onClose={() => setOpen(false)}>
          {message}
        </Alert>
      </Snackbar>
    </div>

  )
}
