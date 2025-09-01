import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import axios from '../Axios/Axios.js'
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import '../App.css';
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import image from '../assets/admin_image.jpg'
import { Snackbar, Alert } from "@mui/material";
export const Forget_password = () => {
    const{
        loginemail,
        setLoginemail,
        updatemail,
        setUpdatemail,
        updatepassword,
        setUpdatepassword,
        updateopen,
        setUpdateopen,
        successupdate,
        setSuccessUpdate,
        updateseverity,
        setUpdateseverity
        }=useContext(Mycontext)
    const navigate=useNavigate()

    const handleClick = () => {
        setUpdateopen(true); 
    };

    const handleClose = () => {
        setUpdateopen(false)
    };

    const update=async()=>{
        const userdata={
            mail:loginemail,
            password:updatepassword
        }
        if (!loginemail || !updatepassword) 
        {
            setSuccessUpdate("Please Fill The Form")
            setUpdateseverity("error")
            handleClick()
            
            //alert("Please Fill The Form") 
        }
        else
        {
            try
            {
                const response=await axios.post('/forgetpassword',userdata)
                if (response.data.message === "Password Updated Successfully")
                {
                    setSuccessUpdate(response.data.message)
                    setUpdateseverity("success")
                    handleClick()
                    
                    setTimeout(() => {
                        navigate("/")
                    }, 500);
                    //alert(response.data.message)
                    //navigate('/')    
                }
                else
                {
                    setSuccessUpdate(response.data.message)
                    setUpdateseverity("error")
                    handleClick()
                    //alert(response.data.message)
                }
            }
            catch (error)
            {
                setSuccessUpdate(error.response.data.message)
                setUpdateseverity("error")
                handleClick()
                //console.log(error.response.data.message);
            }
        }
    }
    useEffect(()=>{
        const token=localStorage.getItem("username")
        if (token)
        {
            navigate('/display')    
        }
    },[])
  return (
    <div>
        <div className="container">
            <div className="row">
                <div className="col">
                <Button variant="contained" onClick={()=>{navigate('/')}} id='sigupbutton'>Login</Button>
                <img src={image} alt="image" className='image'/>
                </div>
                <div className="col" id='signup'>
                    <h1 id='h1'>Update Password</h1>
                    <div>
                        <TextField label="Email" variant="outlined" type='email' value={loginemail} onChange={(event)=>{setLoginemail(event.target.value)}}/>
                        <br />
                        <br />
                        <TextField label="Password" variant="outlined" type="password" onChange={(event)=>{setUpdatepassword(event.target.value)}}/>
                        <br />
                        <br />
                    </div>
                    <Button variant="contained" onClick={()=>{update()}}>Update</Button>
                </div>
            </div>
        </div>
        <Snackbar
            open={updateopen}
            autoHideDuration={500}
            onClose={handleClose}
            //message="Login Successfull"
            anchorOrigin={{ vertical: "top", horizontal: "right" }}>
            <Alert onClose={handleClose} severity={updateseverity} sx={{ width: "100%" }}>{successupdate}</Alert>
        </Snackbar>
    </div>
  )
}
