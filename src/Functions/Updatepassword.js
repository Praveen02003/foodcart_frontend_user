import axios from "../Axios/Axios.js"

export const updatepassword = async (navigate, loginmail, loginpassword, setOpen, setSeverity, setMessage) => {
    if (!loginmail || !loginpassword) {
        // alert("Please fill all the data")
        setOpen(true)
        setMessage("Please fill all the data")
        setSeverity("info")
    }
    else {
        try {
            const userdata = {
                mail: loginmail,
                password: loginpassword
            }
            const response = await axios.post('/passwordupdate', userdata)
            if (response.data.message === "Password updated successfully") {
                // alert(response.data.message)
                setOpen(true)
                setMessage(response.data.message)
                setSeverity("success")
                setTimeout(() => {
                   navigate("/login") 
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