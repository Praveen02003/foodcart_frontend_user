import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import axios from '../Axios/Axios.js'
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { Snackbar, Alert } from "@mui/material";
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import image from '../assets/admin_image.jpg'
import '../App.css'
export const Login = () => {
    const{
        loginemail,
        setLoginemail,
        loginpassword,
        setLoginpassword,
        loginopen,
        setLoginopen,
        successlogin,
        setSuccesslogin,
        loginseverity,
        setLoginseverity
        }=useContext(Mycontext)
    const navigate=useNavigate()

    const handleClick = () => {
        setLoginopen(true); 
    };

    const handleClose = () => {
        setLoginopen(false)
    };

    const login=async()=>{
        const userdata={
            loginemail,
            loginpassword
        }
        if (!loginemail || !loginpassword)
        {
            //alert("Please Fill The Form")  
            setSuccesslogin("Please Fill The Form")  
            setLoginseverity("error")
            handleClick()
        }
        else
        {
            try 
            {
                const response=await axios.post("/login",userdata)
                //alert(response.data.message)
                if (response.data.message === "Login Successfull")
                {
                    setSuccesslogin(response.data.message)
                    handleClick()
                    setLoginseverity("success")
                    setTimeout(() => {
                        navigate('/display')
                    }, 500);
                    localStorage.setItem("username",response.data.token)    
                    //navigate('/display')    
                }
                else
                {
                    setSuccesslogin(response.data.message)
                    setLoginseverity("error")
                    handleClick()
                }
            } 
            catch (error) 
            {
                setSuccesslogin(error.response.data.message)  
                handleClick()
                setLoginseverity("error")
                //alert(error.response.data.message)
            }
        }
        
    }

    const forgetpassword=()=>{
        navigate('/forgetpassword')
    }

    useEffect(()=>{
        if (localStorage.getItem("username"))
        {
            navigate('/display')
        }
    },[])
  return (
    <div>
        <div className="container">
            <div className="row">
                <div className="col">
                    <Button variant="contained" onClick={()=>{navigate('/signup')}} id='sigupbutton'>Signup</Button>
                    <img src={image} alt="image" className='image'/>
                </div>
                <div className="col" id='signup'>
                    <h1 id='h1'>Login</h1>
                    <div>
                        <TextField label="Email" variant="outlined" type="email" onChange={(event)=>{setLoginemail(event.target.value)}}/>
                        <br />
                        <br />
                        <TextField label="Password" variant="outlined" type="password" onChange={(event)=>{setLoginpassword(event.target.value)}}/>
                        <br />
                        <br />
                    </div>
                    <Button variant="contained" onClick={()=>{login()}}>Login</Button>
                    <br />
                    <br />
                    <Button variant="contained" onClick={()=>{forgetpassword()}}>forget password</Button>
                    <Snackbar
                    open={loginopen}
                    autoHideDuration={500} // auto close in 3 seconds
                    onClose={handleClose}
                    //message="Login Successfull"
                    anchorOrigin={{ vertical: "top", horizontal: "right" }}>
                    <Alert onClose={handleClose} severity={loginseverity} sx={{ width: "100%" }}>{successlogin}</Alert>
                    </Snackbar>
                </div>
            </div>
        </div>
    </div>
  )
}
