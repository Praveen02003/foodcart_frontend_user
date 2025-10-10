import axios from "../Axios/Axios.js"
import { getloginuserdata } from "./Getloginuserdata.js"

export const loginuser = async (loginmail, loginpassword, navigate) => {
    if (!loginmail || !loginpassword) {
        alert("please fill all data")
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
                alert(response.data.message)
                navigate('/')
            }
            else {
                alert(response.data.message)
            }
        } catch (error) {
            console.log("error");

        }
    }
}