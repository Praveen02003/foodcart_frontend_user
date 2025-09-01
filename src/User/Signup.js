import React, { useContext } from 'react'
import { Mycontext } from '../App'
import axios from '../Axios/Axios.js'
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { Snackbar, Alert } from "@mui/material";
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import image from '../assets/admin_image.jpg'
import '../App.css'
export const Signup = () => {
    const{
        name,
        setName,
        email,
        setEmail,
        password,
        setPassword,
        confirmpassword,
        setConfirmpassword,
        signupopen,
        setSignupopen,
        successsignup,
        setSuccesssignup,
        signupseverity,
        setSignupseverity
        }
        =useContext(Mycontext)

    const navigate=useNavigate()

    const handleClick = () => {
        setSignupopen(true); 
    };

    const handleClose = () => {
        setSignupopen(false)
    };
    
    const signup=async()=>{
        const userdata={
                name,
                email,
                password,
                confirmpassword
            }
        if (!name || !email || !password || !confirmpassword)
        {
            //alert("Please Fill The Form")
            setSuccesssignup("Please Fill The Form")
            setSignupseverity("error")
            handleClick()
        }
        else
        {
            try 
            {
                const response=await axios.post("/signup",userdata)
                
                if (response.data.message === "Signup Successfully")
                {
                    //alert(response.data.message)
                    setSuccesssignup(response.data.message)
                    setSignupseverity("success")
                    handleClick()
                    setTimeout(() => {
                        navigate('/')
                    }, 800);
                }
                else
                {
                    //alert(response.data.message)
                    setSuccesssignup(response.data.message)
                    setSignupseverity("error")
                    handleClick()
                }
            } 
            catch (error) 
            {
                setSuccesssignup(error.response.data.message)
                setSignupseverity("error")
                handleClick()
                //alert(error.response.data.message)
            }
        }
        
        
    }
  return (
    <div>
        <div class="container">
            <div class="row">
                <div class="col" id='signup'>    
                    <h1 id='h1'>Signup</h1>
                    <div>
                        <TextField label="Name" variant="outlined" type="text" onChange={(event)=>{setName(event.target.value)}}/>
                        <br />
                        <br />
                        <TextField label="Email" variant="outlined" type="email" onChange={(event)=>{setEmail(event.target.value)}}/>
                        <br />
                        <br />
                        <TextField label="Password" variant="outlined"  type="password" onChange={(event)=>{setPassword(event.target.value)}}/>
                        <br />
                        <br />
                        <TextField label="Confirm-Password" variant="outlined" type="password" onChange={(event)=>{setConfirmpassword(event.target.value)}}/>
                        <br />
                        <br />
                    </div>
                    <Button variant="contained" onClick={()=>{signup()}} >Signup</Button>

                    <Snackbar
                    open={signupopen}
                    autoHideDuration={500}
                    onClose={handleClose}
                    //message="Signup Successfully"
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}>
                    <Alert onClose={handleClose} severity={signupseverity} sx={{ width: "100%" }}>{successsignup}</Alert>
                    </Snackbar>
                </div>
                <div class="col">
                    <Button variant="contained" onClick={()=>{navigate('/')}} id='login'>login</Button>
                    <img src={image} alt="image" className='image'/>
                </div>
            </div>
        </div>    
    </div>
  )
}
