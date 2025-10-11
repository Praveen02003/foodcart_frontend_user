import axios from "../Axios/Axios.js"
import { getloginuserdata } from "./Getloginuserdata.js"

export const loginuser = async (loginmail, loginpassword, navigate, setOpen, setSeverity, setMessage) => {
    if (!loginmail || !loginpassword) {
        // alert("please fill all data")
        setOpen(true)
        setMessage("please fill all data")
        setSeverity("info")
    }
    else {
        const userdata = {
            mail: loginmail,
            password: loginpassword
        }
        try {
            const response = await axios.post('/login', userdata)
            if (response.data.message === "Login Successfull") {
                localStorage.setItem('token', response.data.token)
                getloginuserdata()
                // alert(response.data.message)
                setOpen(true)
                setMessage(response.data.message)
                setSeverity("success")
                setTimeout(() => {
                    navigate('/')
                }, 500);
                
            }
            else {
                // alert(response.data.message)
                setOpen(true)
                setMessage(response.data.message)
                setSeverity("error")
            }

        } catch (error) {
            console.log("error");

        }
    }
}